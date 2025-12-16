import React from 'react';
import { FoodDonation } from '../types';
import { Clock, CheckCircle, Truck, ThumbsUp } from 'lucide-react';

interface DonationListProps {
  donations: FoodDonation[];
  isNGO?: boolean;
  onStatusUpdate?: (id: string, status: FoodDonation['status']) => void;
}

const DonationList: React.FC<DonationListProps> = ({ 
  donations, 
  isNGO = false,
  onStatusUpdate 
}) => {
  const getStatusIcon = (status: FoodDonation['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-yellow-500" />;
      case 'accepted':
        return <CheckCircle className="text-blue-500" />;
      case 'collected':
        return <Truck className="text-purple-500" />;
      case 'completed':
        return <ThumbsUp className="text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: FoodDonation['status']) => {
    switch (status) {
      case 'pending':
        return 'Pending';
      case 'accepted':
        return 'Accepted';
      case 'collected':
        return 'Collected';
      case 'completed':
        return 'Completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const handleStatusChange = (id: string, newStatus: FoodDonation['status']) => {
    if (onStatusUpdate) {
      onStatusUpdate(id, newStatus);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-green-600 text-white">
        <h2 className="text-xl font-semibold">
          {isNGO ? 'Available Donations' : 'Your Donations'}
        </h2>
      </div>
      
      {donations.length === 0 ? (
        <div className="p-6 text-center text-gray-500">
          No donations found.
        </div>
      ) : (
        <ul className="divide-y divide-gray-200">
          {donations.map(donation => (
            <li key={donation.id} className="p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{donation.foodType}</h3>
                  <p className="text-sm text-gray-500">
                    {donation.quantity} {donation.unit} • Expires: {formatDate(donation.expiryTime)}
                  </p>
                  
                  {isNGO && (
                    <div className="mt-2">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Donor:</span> {donation.userName}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Address:</span> {donation.userAddress}
                      </p>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Contact:</span> {donation.userPhone}
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col items-end">
                  <div className="flex items-center space-x-1 mb-2">
                    {getStatusIcon(donation.status)}
                    <span className={`text-sm ${
                      donation.status === 'pending' ? 'text-yellow-500' :
                      donation.status === 'accepted' ? 'text-blue-500' :
                      donation.status === 'collected' ? 'text-purple-500' :
                      'text-green-500'
                    }`}>
                      {getStatusText(donation.status)}
                    </span>
                  </div>
                  
                  <p className="text-xs text-gray-500">
                    Created: {formatDate(donation.createdAt)}
                  </p>
                  
                  {isNGO && donation.status === 'pending' && (
                    <button
                      onClick={() => handleStatusChange(donation.id, 'accepted')}
                      className="mt-2 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                    >
                      Accept
                    </button>
                  )}
                  
                  {isNGO && donation.status === 'accepted' && (
                    <button
                      onClick={() => handleStatusChange(donation.id, 'collected')}
                      className="mt-2 px-3 py-1 bg-purple-500 text-white text-sm rounded hover:bg-purple-600"
                    >
                      Mark Collected
                    </button>
                  )}
                  
                  {isNGO && donation.status === 'collected' && (
                    <button
                      onClick={() => handleStatusChange(donation.id, 'completed')}
                      className="mt-2 px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                    >
                      Complete
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DonationList;