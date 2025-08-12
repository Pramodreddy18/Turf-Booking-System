import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
import Header from './Header';
import apiClient from './api';

function App() {
  const [venues, setVenues] = useState([]); // This will hold the master list of all venues
  const [filteredVenues, setFilteredVenues] = useState([]); // This will hold the venues to display
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(''); // State for the search input

  useEffect(() => {
    const fetchVenues = async () => {
      try {
        const response = await apiClient.get('/venues');
        setVenues(response.data);
        setFilteredVenues(response.data); // Initially, display all venues
      } catch (err) {
        setError('Failed to connect to the backend.');
      } finally {
        setLoading(false);
      }
    };
    fetchVenues();
  }, []);

  // This effect runs every time the user types in the search bar
  useEffect(() => {
    const results = venues.filter(venue =>
      venue.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      venue.sport.toLowerCase().includes(searchTerm.toLowerCase()) ||
      venue.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredVenues(results);
  }, [searchTerm, venues]);


  if (loading) return <div><Header /><p className="text-center mt-8">Loading...</p></div>;
  if (error) return <div><Header /><p className="text-center mt-8 text-red-500">{error}</p></div>;

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <main className="container mx-auto p-4 sm:p-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">Find a Venue</h1>
          <p className="text-lg text-gray-600 mt-2">Book your favorite sports venue</p>
        </div>

        {/* --- SEARCH BAR --- */}
        <div className="mb-8 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Search by name, sport, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        {/* --- VENUE GRID --- */}
        {filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredVenues.map((venue) => (
              <Link to={`/venue/${venue.venueId}`} key={venue.venueId}>
                <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out h-full">
                  <img 
                    className="w-full h-48 object-cover" 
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
        ) : (
          <p className="text-center text-gray-500">No venues found matching your search.</p>
        )}
      </main>
    </div>
  )
}

export default App;
