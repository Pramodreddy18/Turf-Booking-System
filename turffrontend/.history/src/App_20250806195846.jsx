import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
import Header from './Header';

function App() {
  const [venues, setVenues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchVenues = async () => {
      try {
        // This fetches the list of venues, including the 'imageUrl' for each one
        const response = await axios.get('http://localhost:8080/api/venues');
        setVenues(response.data);
      } catch (err) {
        setError('Failed to connect to the backend.');
      } finally {
        setLoading(false);
      }
    };
    fetchVenues();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-screen"><p>Loading...</p></div>;
  if (error) return <div className="flex justify-center items-center h-screen"><p className="text-red-500">{error}</p></div>;

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <Header /> {/* Use the new Header here */}
      <main className="p-4 sm:p-8">
        <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">Find a Venue</h1>
            <p className="text-lg text-gray-600 mt-2">Book your favorite sports venue</p>
        </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {venues.map((venue) => (
          <Link to={`/venue/${venue.venueId}`} key={venue.venueId}>
            <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out h-full">
              
              {/* THIS IS THE IMPORTANT CHANGE */}
              <img 
                className="w-full h-48 object-cover" 
                // Use the real imageUrl from the backend. If it's missing, use a placeholder.
                src={venue.imageUrl || `https://placehold.co/600x400/34495e/ecf0f1?text=No+Image`} 
                alt={venue.name}
              />

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 truncate" title={venue.name}>{venue.name}</h3>
                <p className="text-gray-600 mt-1">{venue.sport}</p>
                <p className="text-sm text-gray-500 mt-2 truncate" title={venue.address}>{venue.address}</p>
                <div className="mt-4 text-right">
                  <span className="text-xl font-semibold text-green-600">₹{venue.hourlyRate}</span>
                  <span className="text-gray-500"> / hour</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
      <main/>
    </div>
  )
}

export default App
