import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

// Helper function to format date to YYYY-MM-DD
const formatDate = (date) => {
  const d = new Date(date);
  let month = '' + (d.getMonth() + 1);
  let day = '' + d.getDate();
  const year = d.getFullYear();

  if (month.length < 2) month = '0' + month;
  if (day.length < 2) day = '0' + day;

  return [year, month, day].join('-');
};

const VenueDesc = () => {
  const { id } = useParams();
  const [venue, setVenue] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- New state for booking ---
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingStatus, setBookingStatus] = useState(''); // To show success/error messages

  // --- Fetch venue details and images (existing logic) ---
  useEffect(() => {
    const fetchVenueData = async () => {
      setLoading(true);
      try {
        const [venueResponse, imagesResponse] = await Promise.all([
          axios.get(`http://localhost:8080/api/venues/${id}`),
          axios.get(`http://localhost:8080/api/venues/${id}/images`)
        ]);
        setVenue(venueResponse.data);
        setImages(imagesResponse.data);
      } catch (err) {
        setError("Could not find venue details.");
      } finally {
        setLoading(false);
      }
    };
    fetchVenueData();
  }, [id]);

  // --- NEW: Fetch available slots when date or venue changes ---
  useEffect(() => {
    if (!venue) return; // Don't run if venue data isn't loaded yet

    const generateTimeSlots = (open, close, booked) => {
      const slots = [];
      let [openHour] = open.split(':').map(Number);
      let [closeHour] = close.split(':').map(Number);

      for (let hour = openHour; hour < closeHour; hour++) {
        const timeString = `${hour.toString().padStart(2, '0')}:00`;
        slots.push({
          time: timeString,
          isBooked: booked.includes(`${timeString}:00`),
        });
      }
      return slots;
    };

    const fetchBookedSlots = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/bookings/venue/${id}/date/${selectedDate}`);
        const bookedTimes = response.data;
        const allSlots = generateTimeSlots(venue.openTime, venue.closeTime, bookedTimes);
        setTimeSlots(allSlots);
        setSelectedSlot(null); // Reset selected slot when date changes
        setBookingStatus(''); // Reset booking status
      } catch (err) {
        console.error("Failed to fetch booked slots:", err);
      }
    };

    fetchBookedSlots();
  }, [selectedDate, venue, id]); // Re-run this effect if the date or venue changes

  // --- NEW: Handle the final booking submission ---
  const handleBooking = async () => {
    if (!selectedSlot) {
      setBookingStatus('Please select a time slot.');
      return;
    }

    // Hardcoding user ID for now. In a real app, this would come from login state.
    const bookingDetails = {
      user: { id: 2 }, // Assuming user with ID 2 ("abcd") is making the booking
      venue: { venueId: parseInt(id) },
      bookingDate: selectedDate,
      startTime: `${selectedSlot}:00`,
      endTime: `${(parseInt(selectedSlot.split(':')[0]) + 1).toString().padStart(2, '0')}:00:00`,
    };

    try {
      setBookingStatus('Booking...');
      await axios.post('http://localhost:8080/api/bookings', bookingDetails);
      setBookingStatus('Booking successful!');
      // Refresh slots to show the new booking
      const newTimeSlots = timeSlots.map(slot => 
        slot.time === selectedSlot ? { ...slot, isBooked: true } : slot
      );
      setTimeSlots(newTimeSlots);
      setSelectedSlot(null);
    } catch (err) {
      setBookingStatus(err.response?.data || 'Booking failed. Please try again.');
      console.error("Booking failed:", err);
    }
  };

  if (loading) return <div className="text-center mt-10">Loading details...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!venue) return <div className="text-center mt-10">Venue not found.</div>;

  const mainImageUrl = images.length > 0 ? images[0].imgUrl : `https://placehold.co/1200x600/34495e/ecf0f1?text=${encodeURIComponent(venue.name)}`;

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block">&larr; Back to all venues</Link>
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <img src={mainImageUrl} alt={venue.name} className="w-full h-64 md:h-96 object-cover" />
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{venue.name}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
              <div className="md:col-span-2 space-y-4">
                {/* ... (existing venue details) ... */}
              </div>
              
              {/* --- UPDATED BOOKING SECTION --- */}
              <div className="bg-gray-50 p-6 rounded-lg border h-fit">
                <h2 className="text-2xl font-bold text-center mb-4">Book Now</h2>
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-green-600">₹{venue.hourlyRate}</span>
                  <span className="text-gray-500"> / hour</span>
                </div>
                
                {/* Date Picker */}
                <div className="mb-4">
                  <label htmlFor="date-picker" className="block font-semibold mb-2">Select Date:</label>
                  <input 
                    type="date" 
                    id="date-picker"
                    value={selectedDate}
                    min={formatDate(new Date())} // Prevent booking past dates
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-2 border rounded"
                  />
                </div>

                {/* Time Slot Selector */}
                <div className="mb-4">
                  <h3 className="font-semibold mb-2">Available Slots:</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(slot => (
                      <button 
                        key={slot.time}
                        onClick={() => setSelectedSlot(slot.time)}
                        disabled={slot.isBooked}
                        className={`p-2 rounded border text-center text-sm ${
                          slot.isBooked 
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                            : selectedSlot === slot.time 
                              ? 'bg-blue-600 text-white border-blue-600' 
                              : 'bg-white hover:bg-blue-100'
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
                
                <button 
                  onClick={handleBooking}
                  className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400"
                  disabled={!selectedSlot}
                >
                  Confirm Booking
                </button>
                {bookingStatus && <p className="text-center mt-4 text-sm font-semibold">{bookingStatus}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDesc;
