import React, { useState, useEffect, useCallback } from 'react';
import Header from './Header';
import AllBookings from './components/AllBookings'; 
import AddVenueForm from './components/AddVenueForm';
import ManageVenues from './components/ManageVenues';
import apiClient from './api';

const AdminDashboard = () => {
  // 1. State is now managed by the parent component
  const [venues, setVenues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 2. The function to fetch venues now lives in the parent
  const fetchVenues = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/venues');
      setVenues(response.data);
    } catch (err) {
      setError('Could not fetch venues.');
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. Fetch the venues when the dashboard first loads
  useEffect(() => {
    fetchVenues();
  }, [fetchVenues]);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="container mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Add New Venue</h2>
              {/* 4. Pass the refresh function to the form */}
              <AddVenueForm onVenueAdded={fetchVenues} />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Manage Existing Venues</h2>
              {/* 5. Pass the venue list and the refresh function to the manager */}
              <ManageVenues 
                venues={venues} 
                loading={loading}
                error={error}
                onVenueDeleted={fetchVenues} 
              />
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">All User Bookings</h2>
            <AllBookings />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
