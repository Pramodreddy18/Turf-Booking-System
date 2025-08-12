import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext'; // Import our custom auth hook

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth(); // Get user status and functions from context
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Call the logout function from the context
    navigate('/login'); // Redirect to the login page
  };

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Home Link */}
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Turf<span className="text-blue-600">Booking</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            // --- If the user IS logged in ---
            <>
              {/* Show Admin Dashboard link only if the user is an admin */}
              {user?.role === 'ROLE_ADMIN' && (
                <Link to="/admin/dashboard" className="text-gray-600 hover:text-blue-600">
                  Admin Dashboard
                </Link>
              )}
              
              {/* Show My Bookings link for all logged-in users */}
              <Link to="/my-bookings" className="text-gray-600 hover:text-blue-600">
                My Bookings
              </Link>

              {/* THIS IS THE FIX: Use optional chaining (?.) to safely access user.email */}
              <span className="text-gray-700">Welcome, {user?.email}</span>
              
              <button 
                onClick={handleLogout} 
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            // --- If the user IS NOT logged in ---
            <>
              <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
              <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
