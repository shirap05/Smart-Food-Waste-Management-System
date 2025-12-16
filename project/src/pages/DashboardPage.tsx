import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useDonation } from '../context/DonationContext';
import DonationForm from '../components/DonationForm';
import DonationList from '../components/DonationList';
import RoutePlanner from '../components/RoutePlanner';
import { User, Clock, MapPin, AlertTriangle } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { currentUser } = useAuth();
  const { donations, userDonations, updateDonationStatus } = useDonation();
  
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600">Please log in to view your dashboard.</p>
        </div>
      </div>
    );
  }
  
  const isNGO = currentUser.userType === 'ngo';
  const pendingDonations = donations.filter(d => d.status === 'pending');
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {currentUser.name}</h1>
          <p className="text-gray-600">
            {isNGO 
              ? 'Manage food donations and plan collection routes.' 
              : 'Donate surplus food and track your contributions.'}
          </p>
        </div>
        
        {/* User Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <User className="mr-2 text-green-600" />
            Account Information
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 mb-1">Name:</p>
              <p className="font-medium">{currentUser.name}</p>
            </div>
            
            <div>
              <p className="text-gray-600 mb-1">Email:</p>
              <p className="font-medium">{currentUser.email}</p>
            </div>
            
            <div>
              <p className="text-gray-600 mb-1">Phone:</p>
              <p className="font-medium">{currentUser.phone}</p>
            </div>
            
            <div>
              <p className="text-gray-600 mb-1">User Type:</p>
              <p className="font-medium capitalize">{currentUser.userType}</p>
            </div>
            
            <div className="md:col-span-2">
              <p className="text-gray-600 mb-1">Address:</p>
              <p className="font-medium flex items-start">
                <MapPin size={16} className="mr-1 mt-1 flex-shrink-0" />
                {currentUser.address}
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {!isNGO && (
              <DonationForm />
            )}
            
            {isNGO && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <Clock className="mr-2 text-green-600" />
                  Pending Donations
                </h2>
                
                {pendingDonations.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">
                    No pending donations at the moment.
                  </p>
                ) : (
                  <p className="text-gray-700 mb-4">
                    There are currently <span className="font-bold text-green-600">{pendingDonations.length}</span> pending donations that need your attention.
                  </p>
                )}
                
                <div className="mt-4">
                  <DonationList 
                    donations={pendingDonations} 
                    isNGO={true}
                    onStatusUpdate={updateDonationStatus}
                  />
                </div>
              </div>
            )}
            
            {isNGO && (
              <RoutePlanner />
            )}
          </div>
          
          {/* Right Column */}
          <div>
            <DonationList 
              donations={isNGO ? donations : userDonations} 
              isNGO={isNGO}
              onStatusUpdate={isNGO ? updateDonationStatus : undefined}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;