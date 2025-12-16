import React, { createContext, useState, useContext, ReactNode } from 'react';
import { FoodDonation } from '../types';
import { foodDonations } from '../data/mockData';
import { useAuth } from './AuthContext';

interface DonationContextType {
  donations: FoodDonation[];
  userDonations: FoodDonation[];
  addDonation: (donation: Omit<FoodDonation, 'id' | 'status' | 'createdAt'>) => void;
  updateDonationStatus: (id: string, status: FoodDonation['status']) => void;
}

const DonationContext = createContext<DonationContextType | undefined>(undefined);

export const DonationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [donations, setDonations] = useState<FoodDonation[]>(foodDonations);
  const { currentUser } = useAuth();

  const userDonations = currentUser 
    ? donations.filter(donation => donation.userId === currentUser.id)
    : [];

  const addDonation = (donationData: Omit<FoodDonation, 'id' | 'status' | 'createdAt'>) => {
    const newDonation: FoodDonation = {
      ...donationData,
      id: (donations.length + 1).toString(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setDonations([...donations, newDonation]);
    
    // In a real app, this would trigger a notification to NGOs
    console.log('New donation added, notifying NGOs:', newDonation);
  };

  const updateDonationStatus = (id: string, status: FoodDonation['status']) => {
    setDonations(
      donations.map(donation => 
        donation.id === id ? { ...donation, status } : donation
      )
    );
  };

  return (
    <DonationContext.Provider value={{ donations, userDonations, addDonation, updateDonationStatus }}>
      {children}
    </DonationContext.Provider>
  );
};

export const useDonation = (): DonationContextType => {
  const context = useContext(DonationContext);
  if (context === undefined) {
    throw new Error('useDonation must be used within a DonationProvider');
  }
  return context;
};