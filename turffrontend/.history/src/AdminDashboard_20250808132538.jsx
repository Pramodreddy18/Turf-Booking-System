import React from 'react';
import Header from './Header';
import AllBookings from './components/AllBookings'; 
import AddVenueForm from './components/AddVenueForm';
import ManageVenues from './components/ManageVenues'; // 1. Import the new component

const AdminDashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="container mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Add and Manage Venues */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Add New Venue</h2>
              <AddVenueForm />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">Manage Existing Venues</h2>
              <ManageVenues /> {/* 2. Add the new component here */}
            </div>
          </div>

          {/* Column 2: View All Bookings */}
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
