import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router-dom'

const router=createBrowserRouter([
{
  path:"/",
  element:<App/>,
},
{
   path: "/venue/:id", 
    element: <VenueDesc />,
}
]);
ReactDOM.createRoot(document.getElementById('root')).render(
   <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
