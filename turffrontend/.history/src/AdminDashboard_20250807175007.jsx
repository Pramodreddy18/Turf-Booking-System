import React from 'react';
import Header from './Header';
// We will create these two components next
import AllBookings from './components/AllBookings'; 
import AddVenueForm from './components/AddVenueForm';

const AdminDashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <div className="container mx-auto p-4 sm:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side for adding a new venue */}
          <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Add New Venue</h2>
            <AddVenueForm />
          </div>

          {/* Right side for viewing all bookings */}
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">All User Bookings</h2>
            <AllBookings />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
