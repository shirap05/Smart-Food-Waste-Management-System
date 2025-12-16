import { User, FoodDonation, Location } from '../types';

// Mock users data
export const users: User[] = [
  {
    id: '1',
    name: 'Grand Hotel',
    email: 'info@grandhotel.com',
    phone: '123-456-7890',
    address: '123 Main St, City Center',
    userType: 'hotel',
    password: 'password123'
  },
  {
    id: '2',
    name: 'Tasty Restaurant',
    email: 'contact@tastyrestaurant.com',
    phone: '987-654-3210',
    address: '456 Food Ave, Downtown',
    userType: 'restaurant',
    password: 'password123'
  },
  {
    id: '3',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '555-123-4567',
    address: '789 Residential Blvd, Suburb',
    userType: 'individual',
    password: 'password123'
  },
  {
    id: '4',
    name: 'Food Rescue NGO',
    email: 'contact@foodrescue.org',
    phone: '111-222-3333',
    address: '101 Charity Road, Outreach District',
    userType: 'ngo',
    password: 'password123'
  }
];

// Mock food donations
export const foodDonations: FoodDonation[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Grand Hotel',
    userAddress: '123 Main St, City Center',
    userPhone: '123-456-7890',
    foodType: 'Cooked meals',
    quantity: 25,
    unit: 'servings',
    expiryTime: '2025-06-15T18:00:00',
    status: 'pending',
    createdAt: '2025-06-15T12:00:00',
    location: {
      lat: 40.7128,
      lng: -74.0060
    }
  },
  {
    id: '2',
    userId: '2',
    userName: 'Tasty Restaurant',
    userAddress: '456 Food Ave, Downtown',
    userPhone: '987-654-3210',
    foodType: 'Fresh vegetables',
    quantity: 10,
    unit: 'kg',
    expiryTime: '2025-06-16T10:00:00',
    status: 'accepted',
    createdAt: '2025-06-15T09:00:00',
    location: {
      lat: 40.7300,
      lng: -73.9950
    }
  },
  {
    id: '3',
    userId: '3',
    userName: 'John Doe',
    userAddress: '789 Residential Blvd, Suburb',
    userPhone: '555-123-4567',
    foodType: 'Bread and pastries',
    quantity: 15,
    unit: 'packages',
    expiryTime: '2025-06-15T20:00:00',
    status: 'collected',
    createdAt: '2025-06-15T14:00:00',
    location: {
      lat: 40.7400,
      lng: -74.0100
    }
  }
];

// Mock locations for route optimization
export const locations: Location[] = [
  {
    id: '1',
    name: 'Food Rescue NGO HQ',
    address: '101 Charity Road, Outreach District',
    lat: 40.7200,
    lng: -74.0000
  },
  {
    id: '2',
    name: 'Grand Hotel',
    address: '123 Main St, City Center',
    lat: 40.7128,
    lng: -74.0060
  },
  {
    id: '3',
    name: 'Tasty Restaurant',
    address: '456 Food Ave, Downtown',
    lat: 40.7300,
    lng: -73.9950
  },
  {
    id: '4',
    name: 'John Doe Residence',
    address: '789 Residential Blvd, Suburb',
    lat: 40.7400,
    lng: -74.0100
  }
];