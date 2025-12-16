import React from 'react';
import { useAuth } from '../context/AuthContext';
import RoutePlanner from '../components/RoutePlanner';
import { AlertTriangle } from 'lucide-react';

const RoutePlannerPage: React.FC = () => {
  const { currentUser } = useAuth();
  
  if (!currentUser || currentUser.userType !== 'ngo') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600">This page is only available to NGO accounts.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Route Planner</h1>
          <p className="text-gray-600">
            Plan the most efficient routes to collect food donations using Dijkstra's algorithm.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <RoutePlanner />
          
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">About Dijkstra's Algorithm</h2>
            <p className="text-gray-700 mb-4">
              Our route planner uses Dijkstra's algorithm to find the shortest path between multiple collection points. This helps optimize your food collection routes, saving time and resources.
            </p>
            <p className="text-gray-700 mb-4">
              The algorithm works by calculating the shortest distance from a starting point to all other points, then creating an optimal route based on these distances.
            </p>
            <p className="text-gray-700">
              For each collection day, you can set your starting location and get the most efficient route to collect all donations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutePlannerPage;