export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  userType: 'hotel' | 'restaurant' | 'individual' | 'ngo';
  password: string; // In a real app, this would be hashed and not stored in frontend
}

export interface FoodDonation {
  id: string;
  userId: string;
  userName: string;
  userAddress: string;
  userPhone: string;
  foodType: string;
  quantity: number;
  unit: 'kg' | 'servings' | 'packages';
  expiryTime: string;
  status: 'pending' | 'accepted' | 'collected' | 'completed';
  createdAt: string;
  location: {
    lat: number;
    lng: number;
  };
}

export interface Location {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
}

export interface Graph {
  [key: string]: {
    [key: string]: number;
  };
}