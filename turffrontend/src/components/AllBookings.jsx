import React, { useState, useEffect } from 'react';
import apiClient from '../api';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllBookings = async () => {
      try {
        const response = await apiClient.get('/bookings/all');
        setBookings(response.data);
      } catch (err) {
        console.error("Failed to fetch all bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllBookings();
  }, []);

  if (loading) return <p>Loading all bookings...</p>;

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {bookings.length > 0 ? bookings.map(b => (
        <div key={b.bookingId} className="border p-3 rounded">
          <p><strong>User:</strong> {b.user.email}</p>
          <p><strong>Venue:</strong> {b.venue.name}</p>
          <p><strong>Date:</strong> {b.bookingDate}</p>
          <p><strong>Time:</strong> {b.startTime} - {b.endTime}</p>
        </div>
      )) : <p>No bookings found.</p>}
    </div>
  );
};

export default AllBookings;
