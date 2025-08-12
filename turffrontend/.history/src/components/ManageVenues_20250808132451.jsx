import React, { useState, useEffect } from 'react';
import apiClient from '../api';

const ManageVenues = () => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  // Function to fetch all venues
  const fetchVenues = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/venues');
      setVenues(response.data);
    } catch (err) {
      setError('Could not fetch venues.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch venues when the component mounts
  useEffect(() => {
    fetchVenues();
  }, []);

  const handleDelete = async (venueId) => {
    // Ask for confirmation before deleting
    if (window.confirm('Are you sure you want to delete this venue?')) {
      try {
        await apiClient.delete(`/venues/${venueId}`);
        setStatus(`Venue ${venueId} deleted successfully.`);
        // Refresh the list of venues after deleting
        fetchVenues();
      } catch (err) {
        setStatus(`Failed to delete venue ${venueId}.`);
        console.error(err);
      }
    }
  };

  if (loading) return <p>Loading venues...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-4">
      {status && <p className="text-center font-semibold mb-4">{status}</p>}
      {venues.map(venue => (
        <div key={venue.venueId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border">
          <div>
            <p className="font-bold">{venue.name}</p>
            <p className="text-sm text-gray-600">{venue.address}</p>
          </div>
          <div className="flex space-x-2">
            {/* We will add the Edit functionality in the next step */}
            <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm">
              Edit
            </button>
            <button 
              onClick={() => handleDelete(venue.venueId)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ManageVenues;
