import React, { useState } from 'react';
import apiClient from '../api';

// Accept the onVenueAdded function as a prop to refresh the parent's list
const AddVenueForm = ({ onVenueAdded }) => {
  // State for all form fields
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [sport, setSport] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [amenities, setAmenities] = useState('');
  const [openTime, setOpenTime] = useState('');
  const [closeTime, setCloseTime] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Adding venue...');

    // Create the venue object with all fields
    const newVenue = { 
      name, 
      address, 
      sport, 
      hourlyRate,
      amenities,
      openTime: `${openTime}:00`,
      closeTime: `${closeTime}:00`
    };

    try {
      // Step 1: Create the new venue
      const venueResponse = await apiClient.post('/venues', newVenue);
      const newVenueId = venueResponse.data.venueId;

      // Step 2: If an image URL was provided, add it to the new venue
      if (imageUrl.trim() !== '') {
        await apiClient.post(`/venues/${newVenueId}/images`, { imageUrl });
      }

      setStatus('Venue added successfully!');
      
      // Call the parent's refresh function
      if (onVenueAdded) {
        onVenueAdded();
      }

      // Clear all form fields
      setName('');
      setAddress('');
      setSport('');
      setHourlyRate('');
      setAmenities('');
      setOpenTime('');
      setCloseTime('');
      setImageUrl('');

    } catch (err) {
      setStatus('Failed to add venue. Please check the details.');
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Venue Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Address</label>
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Sport(s)</label>
        <input type="text" value={sport} onChange={(e) => setSport(e.target.value)} className="w-full mt-1 p-2 border rounded" placeholder="e.g., Football, Cricket" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Hourly Rate (₹)</label>
        <input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Amenities</label>
        <input type="text" value={amenities} onChange={(e) => setAmenities(e.target.value)} className="w-full mt-1 p-2 border rounded" placeholder="e.g., Parking, Washrooms" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Opening Time</label>
          <input type="time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Closing Time</label>
          <input type="time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Image URL</label>
        <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full mt-1 p-2 border rounded" placeholder="https://example.com/image.jpg" />
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Venue</button>
      {status && <p className="text-center mt-2">{status}</p>}
    </form>
  );
};

export default AddVenueForm;
