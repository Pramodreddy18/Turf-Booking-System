import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "./Header";
import { useAuth } from "./AuthContext";
import apiClient from "./api";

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

// Helper function to generate time slots
const generateTimeSlots = (open, close, booked) => {
  const slots = [];
  if (typeof open !== 'string' || typeof close !== 'string') {
    console.error("Invalid open/close times provided:", open, close);
    return [];
  }
  let openHour = parseInt(open.split(':')[0]);
  let closeHour = parseInt(close.split(':')[0]);
  if (closeHour < openHour) {
    closeHour += 24;
  }
  for (let hour = openHour; hour < closeHour; hour++) {
    const currentHour = hour % 24;
    const timeString = `${currentHour.toString().padStart(2, '0')}:00`;
    slots.push({
      time: timeString,
      isBooked: booked.includes(`${timeString}:00`),
    });
  }
  return slots;
};


const VenueDesc = () => {
  const { id } = useParams();
  const { user, isAuthenticated ,token} = useAuth();

  const [venue, setVenue] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isBookingMode, setIsBookingMode] = useState(false);
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [duration, setDuration] = useState(1);
  const [bookingStatus, setBookingStatus] = useState('');
  const [selectedSport, setSelectedSport] = useState('');

  // Fetch venue details and images (public data)
  useEffect(() => {
    const fetchVenueData = async () => {
      setLoading(true);
      try {
        const [venueResponse, imagesResponse] = await Promise.all([
          apiClient.get(`/venues/${id}`),
          apiClient.get(`/venues/${id}/images`)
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
  
  // Set the default sport when venue data loads
  useEffect(() => {
    if (venue?.sport) {
      setSelectedSport(venue.sport.split(',')[0].trim());
    }
  }, [venue]);

  // Fetch available slots (protected data)
  const fetchBookedSlots = useCallback(async () => {
    if (!venue || !isBookingMode || !selectedSport||!token) return;
    console.log('Using token:', token); 
    
    try {
      const response = await apiClient.get(`/bookings/venue/${id}/date/${selectedDate}`, {
        params: { sport: selectedSport },
        headers: {
        Authorization: `Bearer ${token}`, // <-- attach token here
      },
      });
      
      const bookedTimes = response.data;
      const allSlots = generateTimeSlots(venue.openTime, venue.closeTime, bookedTimes);
      setTimeSlots(allSlots);
    } catch (err) {
      console.error("Failed to fetch booked slots:", err);
       console.error('Full error response:', err.response?.data);
  console.error('Status code:', err.response?.status);
  console.error('Headers:', err.response?.headers);
      setError("Could not load time slots. Please ensure you are logged in.");
    }
  }, [id, selectedDate, venue, isBookingMode, selectedSport,token]);

  useEffect(() => {
    if (isBookingMode) {
      fetchBookedSlots();
    }
  }, [isBookingMode, fetchBookedSlots]);


  const handleBooking = async () => {
    if (!selectedSlot) {
      setBookingStatus('Please select a start time.');
      return;
    }
    
    const startTime = selectedSlot;
    const startHour = parseInt(startTime.split(':')[0]);
    const endTime = `${(startHour + duration).toString().padStart(2, '0')}:00:00`;

    for (let i = 0; i < duration; i++) {
        const checkHour = startHour + i;
        const checkTime = `${checkHour.toString().padStart(2, '0')}:00`;
        const slotIsBooked = timeSlots.find(slot => slot.time === checkTime)?.isBooked;
        if (slotIsBooked) {
            setBookingStatus(`Booking failed: Slot at ${checkTime} is unavailable.`);
            return;
        }
    }

    const bookingDetails = {
      user: { id: user.id }, 
      venue: { venueId: parseInt(id) },
      sport: selectedSport,
      bookingDate: selectedDate,
      startTime: `${startTime}:00`,
      endTime: endTime,
    };

    try {
      setBookingStatus('Booking in progress...');
      await apiClient.post('/bookings', bookingDetails);
      setBookingStatus('Booking successful!');
      setSelectedSlot(null);
      fetchBookedSlots();
    } catch (err) {
      setBookingStatus(err.response?.data || 'Booking failed. Please try again.');
    }
  };

  if (loading) return (
    <>
      <Header />
      <div className="text-center mt-10">Loading details...</div>
    </>
  );
  if (error && !isBookingMode) return (
    <>
      <Header />
      <div className="text-center mt-10 text-red-500">{error}</div>
    </>
  );
  if (!venue) return (
    <>
      <Header />
      <div className="text-center mt-10">Venue not found.</div>
    </>
  );

  const mainImageUrl = images.length > 0 ? images[0].imgUrl : `https://placehold.co/1200x600/34495e/ecf0f1?text=${encodeURIComponent(venue.name)}`;
  const totalCost = venue.hourlyRate * duration;

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="p-4 sm:p-8">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block">&larr; Back to all venues</Link>
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <img src={mainImageUrl} alt={venue.name} className="w-full h-64 md:h-96 object-cover" />
            <div className="p-8">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{venue.name}</h1>
              
              {isBookingMode ? (
                // --- THIS IS THE BOOKING VIEW JSX ---
                <div className="bg-gray-50 p-6 rounded-lg border">
                  <h2 className="text-2xl font-bold text-center mb-4">Book a Slot</h2>
                  
                  {venue.sport.includes(',') && (
                    <div className="mb-4">
                      <label htmlFor="sport-select" className="block font-semibold mb-2">Select Sport:</label>
                      <select id="sport-select" value={selectedSport} onChange={(e) => { setSelectedSport(e.target.value); setSelectedSlot(null); }} className="w-full p-2 border rounded">
                        {venue.sport.split(',').map(s => s.trim()).map(sportName => (
                          <option key={sportName} value={sportName}>{sportName}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="mb-4">
                    <label htmlFor="date-picker" className="block font-semibold mb-2">Select Date:</label>
                    <input type="date" id="date-picker" value={selectedDate} min={formatDate(new Date())} onChange={(e) => setSelectedDate(e.target.value)} className="w-full p-2 border rounded" />
                  </div>
                  
                  <div className="mb-4">
                    <label htmlFor="duration-select" className="block font-semibold mb-2">Select Duration:</label>
                    <select id="duration-select" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full p-2 border rounded">
                      <option value={1}>1 Hour</option>
                      <option value={2}>2 Hours</option>
                      <option value={3}>3 Hours</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-semibold mb-2">Select Start Time:</h3>
                    {timeSlots.length > 0 ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {timeSlots.map(slot => (
                          <button key={slot.time} onClick={() => setSelectedSlot(slot.time)} disabled={slot.isBooked} className={`p-2 rounded border text-center text-sm ${slot.isBooked ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : selectedSlot === slot.time ? 'bg-blue-600 text-white border-blue-600' : 'bg-white hover:bg-blue-100'}`}>
                            {slot.time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No slots available for this venue.</p>
                    )}
                  </div>

                  <div className="text-center my-4">
                      <p className="text-lg">Total Price: <span className="font-bold text-green-600">₹{totalCost}</span></p>
                  </div>

                  <button onClick={handleBooking} className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400" disabled={!selectedSlot}>
                    Confirm Booking
                  </button>
                  {bookingStatus && <p className="text-center mt-4 text-sm font-semibold">{bookingStatus}</p>}
                </div>
              ) : (
                // --- DETAILS VIEW ---
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
                  <div className="md:col-span-2 space-y-4">
                    <div><h3 className="font-semibold text-lg text-gray-700">Sport(s)</h3><p className="text-gray-600">{venue.sport}</p></div>
                    <div><h3 className="font-semibold text-lg text-gray-700">Address</h3><p className="text-gray-600">{venue.address}</p></div>
                    <div><h3 className="font-semibold text-lg text-gray-700">Amenities</h3><p className="text-gray-600">{venue.amenities}</p></div>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg border h-fit flex flex-col justify-center items-center">
                    <div className="text-center mb-6">
                      <span className="text-3xl font-bold text-green-600">₹{venue.hourlyRate}</span>
                      <span className="text-gray-500"> / hour</span>
                    </div>

                    {isAuthenticated ? (
                      <button onClick={() => setIsBookingMode(true)} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Book Now
                      </button>
                    ) : (
                      <p className="text-center font-semibold">
                        <Link to="/login" className="text-blue-600 hover:underline">Login</Link> to book a slot.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDesc;
