import React, { useState } from 'react';
import { useDonation } from '../context/DonationContext';
import { useAuth } from '../context/AuthContext';

const DonationForm: React.FC = () => {
  const { currentUser } = useAuth();
  const { addDonation } = useDonation();
  
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    unit: 'kg',
    expiryTime: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) return;
    
    setIsSubmitting(true);
    
    // Mock location data (in a real app, this would come from geolocation API)
    const location = {
      lat: 40.7128 + (Math.random() * 0.05),
      lng: -74.0060 + (Math.random() * 0.05)
    };
    
    addDonation({
      userId: currentUser.id,
      userName: currentUser.name,
      userAddress: currentUser.address,
      userPhone: currentUser.phone,
      foodType: formData.foodType,
      quantity: Number(formData.quantity),
      unit: formData.unit as 'kg' | 'servings' | 'packages',
      expiryTime: formData.expiryTime,
      location
    });
    
    // Reset form
    setFormData({
      foodType: '',
      quantity: '',
      unit: 'kg',
      expiryTime: ''
    });
    
    setSuccess(true);
    setIsSubmitting(false);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">Donate Food</h2>
      
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          Donation submitted successfully! NGOs have been notified.
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="foodType" className="block text-gray-700 mb-2">
            Food Type
          </label>
          <input
            type="text"
            id="foodType"
            name="foodType"
            value={formData.foodType}
            onChange={handleChange}
            placeholder="e.g., Cooked meals, Fresh vegetables, Bread"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>
        
        <div className="mb-4 flex space-x-4">
          <div className="flex-1">
            <label htmlFor="quantity" className="block text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          
          <div className="w-1/3">
            <label htmlFor="unit" className="block text-gray-700 mb-2">
              Unit
            </label>
            <select
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="kg">Kilograms (kg)</option>
              <option value="servings">Servings</option>
              <option value="packages">Packages</option>
            </select>
          </div>
        </div>
        
        <div className="mb-4">
          <label htmlFor="expiryTime" className="block text-gray-700 mb-2">
            Best Before / Expiry Time
          </label>
          <input
            type="datetime-local"
            id="expiryTime"
            name="expiryTime"
            value={formData.expiryTime}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 disabled:bg-green-300"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Donation'}
        </button>
      </form>
    </div>
  );
};

export default DonationForm;