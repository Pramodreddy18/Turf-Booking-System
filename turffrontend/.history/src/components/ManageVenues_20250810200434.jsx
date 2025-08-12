import React, { useState } from 'react';
import apiClient from '../api';

// 1. Accept venues, loading, error, and the onRefresh callback as props
const ManageVenues = ({ venues, loading, error, onRefresh }) => {
  const [status, setStatus] = useState('');
  const [editingVenue, setEditingVenue] = useState(null); // Keep edit state here

  const handleDelete = async (venueId) => {
    if (window.confirm('Are you sure you want to delete this venue?')) {
      try {
        await apiClient.delete(`/venues/${venueId}`);
        setStatus(`Venue ${venueId} deleted successfully.`);
        // 2. Call the parent's refresh function
        onRefresh(); 
      } catch (err) {
        setStatus(`Failed to delete venue ${venueId}.`);
      }
    }
  };
  
  const handleUpdate = async (updatedVenue) => {
    try {
      await apiClient.put(`/venues/${updatedVenue.venueId}`, updatedVenue);
      setStatus(`Venue ${updatedVenue.venueId} updated successfully.`);
      setEditingVenue(null);
      onRefresh();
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
        {/* 3. Map over the venues from props */}
        {venues.map(venue => (
          <div key={venue.venueId} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border mb-2">
            <div>
              <p className="font-bold">{venue.name}</p>
              <p className="text-sm text-gray-600">{venue.address}</p>
            </div>
            <div className="flex space-x-2">
              <button onClick={() => setEditingVenue(venue)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm">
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

// Keep EditVenueModal component here if it's in the same file
const EditVenueModal = ({ venue, onClose, onSave }) => {
    // ... same as before
    const [formData, setFormData] = useState({
    ...venue,
    openTime: venue.openTime ? venue.openTime.substring(0, 5) : '',
    closeTime: venue.closeTime ? venue.closeTime.substring(0, 5) : '',
  });

  useEffect(() => {
    setFormData({
      ...venue,
      openTime: venue.openTime ? venue.openTime.substring(0, 5) : '',
      closeTime: venue.closeTime ? venue.closeTime.substring(0, 5) : '',
    });
  }, [venue]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      openTime: `${formData.openTime}:00`,
      closeTime: `${formData.closeTime}:00`,
    });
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
          <div>
            <label className="block text-sm font-medium">Amenities</label>
            <input type="text" name="amenities" value={formData.amenities} onChange={handleChange} className="w-full mt-1 p-2 border rounded" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Opening Time</label>
              <input type="time" name="openTime" value={formData.openTime} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
            </div>
            <div>
              <label className="block text-sm font-medium">Closing Time</label>
              <input type="time" name="closeTime" value={formData.closeTime} onChange={handleChange} className="w-full mt-1 p-2 border rounded" required />
            </div>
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

export default ManageVenues;
