import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import { useAuth } from './AuthContext';
import apiClient from './api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth(); // Get the logged-in user from our context

  useEffect(() => {
    // Don't try to fetch bookings if the user isn't logged in or we don't have their ID yet
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const fetchUserBookings = async () => {
      try {
        // Make an API call to the endpoint that gets bookings for a specific user
        const response = await apiClient.get(`/bookings/user/${user.id}`);
        setBookings(response.data);
      } catch (err) {
        console.error("Failed to fetch user bookings:", err);
        setError("Could not load your bookings. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserBookings();
  }, [user]); // Re-run the effect if the user object changes

  if (loading) {
    return (
      <>
        <Header />
        <div className="text-center mt-10">Loading your bookings...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="text-center mt-10 text-red-500">{error}</div>
      </>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="container mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Bookings</h1>
        
        {bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.bookingId} className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-blue-600">{booking.venue.name}</h2>
                  <p className="text-gray-600"><strong>Sport:</strong> {booking.sport}</p>
                  <p className="text-gray-600"><strong>Date:</strong> {booking.bookingDate}</p>
                  <p className="text-gray-600"><strong>Time:</strong> {booking.startTime} - {booking.endTime}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">₹{booking.amount}</p>
                  <span className={`px-3 py-1 text-sm rounded-full text-white ${
                    booking.status === 'CONFIRMED' ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-600">You have not made any bookings yet.</p>
            <Link to="/" className="mt-4 inline-block bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700">
              Book a Venue
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
