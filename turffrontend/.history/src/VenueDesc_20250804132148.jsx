import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const VenueDesc = () => {
  const { id } = useParams(); // Get the ID from the URL
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVenueById = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/venues/${id}`);
        setVenue(response.data);
      
      } catch (err) {
        setError("Could not find venue details.");
      } finally {
        setLoading(false);
      }
    };

    fetchVenueById();
  }, [id]); // Re-run if the ID changes

  if (loading) return <div className="text-center mt-10">Loading details...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back to Home Link */}
        <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block">&larr; Back to all venues</Link>
        
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <img 
            src={`https://placehold.co/1200x600/34495e/ecf0f1?text=${encodeURIComponent(venue.name)}`} 
            alt={venue.name}
            className="w-full h-64 object-cover"
          />
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{venue.name}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              {/* Left Column for Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-700">Sport</h3>
                  <p className="text-gray-600">{venue.sport}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-700">Address</h3>
                  <p className="text-gray-600">{venue.address}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-700">Amenities</h3>
                  <p className="text-gray-600">{venue.amenities}</p>
                </div>
              </div>
              
              {/* Right Column for Booking */}
              <div className="bg-gray-50 p-6 rounded-lg border">
                <h2 className="text-2xl font-bold text-center mb-4">Book Now</h2>
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-green-600">₹{venue.hourlyRate}</span>
                  <span className="text-gray-500"> / hour</span>
                </div>
                {/* We will add date/time pickers and a booking button here later */}
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Check Availability
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDesc;
