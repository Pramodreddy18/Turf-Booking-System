import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import VenueDesc from './VenueDesc.jsx'; 
import Login from './Login.jsx';
import Register from './Register.jsx';
import './index.css'
import { AuthProvider } from './AuthContext.jsx';
import MyBookings from './MyBookings.jsx';


const router = createBrowserRouter([
  {
    path: "/", // The home page
    element: <App />,
  },
  {
    path: "/venue/:id", 
    element: <VenueDesc />,
  },
  {
    path: "/login", 
    element: <Login />,
  },
  {
    path: "/register", 
    element: <Register />,
  },
  { path: "/my-bookings", element: <MyBookings /> },
]);

// 2. Provide the router to your application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
   
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)
