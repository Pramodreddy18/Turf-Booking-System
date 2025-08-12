import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from './App.jsx'
import VenueDesc from './VenueDesc.jsx'; 
import './index.css'


const router = createBrowserRouter([
  {
    path: "/", // The home page
    element: <App />,
  },
  {
    path: "/venue/:id", // The venue detail page, with a dynamic ID
    element: <VenueDesc />,
  },
]);

// 2. Provide the router to your application
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
