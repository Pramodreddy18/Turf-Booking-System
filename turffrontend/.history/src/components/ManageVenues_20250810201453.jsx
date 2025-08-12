import React, { useState, useEffect } from 'react'; // <-- useEffect has been added here
import apiClient from '../api';

// A new component for the Edit Form, defined within the same file for simplicity
const EditVenueModal = ({ venue, onClose, onSave }) => {
  const [formData, setFormData] = useState(venue);

  useEffect(() => {
    setFormData(venue);
  }, [venue]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Edit Venue</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Venue Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium">Address</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium">Sport(s)</label>
            <input type="text" name="sport" value={formData.sport} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
          </div>
          <div>
            <label className="block text-sm font-medium">Hourly Rate</label>
            <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
          </div>
          <div className="flex justify-end space-x-4 mt-6">
            <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


const ManageVenues = () => {
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [editingVenue, setEditingVenue] = useState(null); // State to track which venue is being edited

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

  useEffect(() => {
    fetchVenues();
  }, []);

  const handleDelete = async (venueId) => {
    if (window.confirm('Are you sure you want to delete this venue?')) {
      try {
        await apiClient.delete(`/venues/${venueId}`);
        setStatus(`Venue ${venueId} deleted successfully.`);
        fetchVenues();
      } catch (err) {
        setStatus(`Failed to delete venue ${venueId}.`);
      }
    }
  };

  const handleUpdate = async (updatedVenue) => {
    try {
      await apiClient.put(`/venues/${updatedVenue.venueId}`, updatedVenue);
      setStatus(`Venue ${updatedVenue.venueId} updated successfully.`);
      setEditingVenue(null); // Close the modal
      fetchVenues(); // Refresh the list
    } catch (err) {
      setStatus(`Failed to update venue ${updatedVenue.venueId}.`);
      console.error(err);
    }
  };

  if (loading) return <p>Loading venues...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-4">
      {status && <p className="text-center font-semibold mb-4">{status}</p>}
      <div className="max-h-96 overflow-y-auto pr-2">
        {venues.map(venue => (
          <div key={venue.venueId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border mb-2">
            <div>
              <p className="font-bold">{venue.name}</p>
              <p className="text-sm text-gray-600">{venue.address}</p>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setEditingVenue(venue)} // Set the venue to be edited
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm"
              >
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

      {/* Conditionally render the Edit Modal */}
      {editingVenue && (
        <EditVenueModal 
          venue={editingVenue}
          onClose={() => setEditingVenue(null)}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
};

export default ManageVenues;
