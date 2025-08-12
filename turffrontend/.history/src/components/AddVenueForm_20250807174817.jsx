import React, { useState } from 'react';
import apiClient from '../api';

const AddVenueForm = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [sport, setSport] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newVenue = { name, address, sport, hourlyRate };
    try {
      await apiClient.post('/venues', newVenue);
      setStatus('Venue added successfully!');
      // Clear form
      setName('');
      setAddress('');
      setSport('');
      setHourlyRate('');
    } catch (err) {
      setStatus('Failed to add venue.');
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
        <input type="text" value={sport} onChange={(e) => setSport(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Hourly Rate</label>
        <input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className="w-full mt-1 p-2 border rounded" required />
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Venue</button>
      {status && <p className="text-center mt-2">{status}</p>}
    </form>
  );
};

export default AddVenueForm;
