import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const ProtectedRoute = ({ adminOnly = false }) => {
  const { isAuthenticated, isAdmin, user } = useAuth();

  if (!isAuthenticated) {
    // If the user is not logged in, redirect them to the login page
    return <Navigate to="/login" />;
  }

  if (adminOnly && !isAdmin) {
    // If the route is for admins only and the user is not an admin,
    // redirect them to the home page (or a "not authorized" page)
    return <Navigate to="/" />;
  }

  // If the user is authenticated (and has the right role if required),
  // render the child components
  return <Outlet />;
};

export default ProtectedRoute;
