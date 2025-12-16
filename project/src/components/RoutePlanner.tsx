import React, { useState, useEffect } from 'react';
import { locations } from '../data/mockData';
import { findOptimalRoute } from '../utils/dijkstra';
import { MapPin, Navigation } from 'lucide-react';

const RoutePlanner: React.FC = () => {
  const [startLocationId, setStartLocationId] = useState<string>(locations[0].id);
  const [route, setRoute] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  
  useEffect(() => {
    if (startLocationId) {
      calculateRoute();
    }
  }, [startLocationId]);
  
  const calculateRoute = () => {
    setIsCalculating(true);
    
    // Simulate API delay
    setTimeout(() => {
      const optimalRoute = findOptimalRoute(locations, startLocationId);
      setRoute(optimalRoute);
      setIsCalculating(false);
    }, 1000);
  };
  
  const getLocationById = (id: string) => {
    return locations.find(location => location.id === id);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Navigation className="mr-2 text-green-600" />
        Optimal Collection Route Planner
      </h2>
      
      <div className="mb-6">
        <label htmlFor="startLocation" className="block text-gray-700 mb-2">
          Starting Location
        </label>
        <select
          id="startLocation"
          value={startLocationId}
          onChange={(e) => setStartLocationId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {locations.map(location => (
            <option key={location.id} value={location.id}>
              {location.name}
            </option>
          ))}
        </select>
      </div>
      
      <button
        onClick={calculateRoute}
        disabled={isCalculating}
        className="mb-6 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 disabled:bg-green-300"
      >
        {isCalculating ? 'Calculating...' : 'Calculate Optimal Route'}
      </button>
      
      {route.length > 0 && (
        <div>
          <h3 className="font-medium text-lg mb-3">Optimal Collection Route:</h3>
          <ol className="border border-gray-200 rounded-md divide-y divide-gray-200">
            {route.map((locationId, index) => {
              const location = getLocationById(locationId);
              if (!location) return null;
              
              return (
                <li key={locationId} className="p-4 flex items-start">
                  <div className="flex-shrink-0 mr-3">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-600">
                      {index === 0 ? (
                        <Navigation size={16} />
                      ) : (
                        <span className="text-sm font-medium">{index}</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium">{location.name}</h4>
                    <p className="text-sm text-gray-500 flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {location.address}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Coordinates: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          
          <div className="mt-4 text-sm text-gray-500">
            <p>
              <strong>Note:</strong> This route is calculated using Dijkstra's algorithm to find the shortest path between all collection points, minimizing travel distance.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoutePlanner;