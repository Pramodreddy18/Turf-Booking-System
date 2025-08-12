import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

const VenueDesc = () => {
  const { id } = useParams(); // Get the ID from the URL
  const [venue, setVenue] = useState(null);
  const [images, setImages] = useState([]); // State to hold the venue images
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVenueData = async () => {
      try {
        // Use Promise.all to fetch both venue details and images at the same time
        const [venueResponse, imagesResponse] = await Promise.all([
          axios.get(`http://localhost:8080/api/venues/${id}`),
          axios.get(`http://localhost:8080/api/venues/${id}/images`)
        ]);
        
        setVenue(venueResponse.data);
        setImages(imagesResponse.data);

      } catch (err) {
        console.error("Failed to fetch venue data:", err);
        setError("Could not find venue details.");
      } finally {
        setLoading(false);
      }
    };

    fetchVenueData();
  }, [id]); // Re-run if the ID changes

  if (loading) return <div className="text-center mt-10">Loading details...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!venue) return <div className="text-center mt-10">Venue not found.</div>;

  // Use the first image as the main display image, or a placeholder if none exist
  const mainImageUrl = images.length > 0 
    ? images[0].imgUrl 
    : `https://placehold.co/1200x600/34495e/ecf0f1?text=${encodeURIComponent(venue.name)}`;

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-blue-500 hover:underline mb-6 inline-block">&larr; Back to all venues</Link>
        
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Main Hero Image */}
          <img 
            src={mainImageUrl}
            alt={venue.name}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{venue.name}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
              {/* Left Column for Details (takes 2/3 of the space) */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <h3 className="font-semibold text-lg text-gray-700">Sport(s)</h3>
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
              
              {/* Right Column for Booking (takes 1/3 of the space) */}
              <div className="bg-gray-50 p-6 rounded-lg border h-fit">
                <h2 className="text-2xl font-bold text-center mb-4">Book Now</h2>
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-green-600">₹{venue.hourlyRate}</span>
                  <span className="text-gray-500"> / hour</span>
                </div>
                <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  Check Availability
                </button>
              </div>
            </div>

            {/* Image Gallery Section */}
            {images.length > 0 && (
              <div className="mt-10 pt-6 border-t">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {images.map(image => (
                    <div key={image.imgId} className="overflow-hidden rounded-lg">
                      <img 
                        src={image.imgUrl} 
                        alt={`${venue.name} gallery image`}
                        className="w-full h-32 object-cover transform hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDesc;
