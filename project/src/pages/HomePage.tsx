import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Recycle, Clock, Users } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="bg-green-600 text-white py-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(22, 101, 52, 0.8), rgba(22, 101, 52, 0.9)), url("https://images.unsplash.com/photo-1488459716781-31db52582fe9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Reduce Food Waste, Feed the Community</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Connect surplus food from restaurants, hotels, and homes with those who need it most.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/register" 
              className="bg-white text-green-600 px-6 py-3 rounded-md font-medium hover:bg-green-50 transition"
            >
              Register Now
            </Link>
            <Link 
              to="/about" 
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white hover:bg-opacity-10 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-4">
              <Utensils size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Register & Donate</h3>
            <p className="text-gray-600">
              Hotels, restaurants, and individuals can register and list surplus food for donation.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-4">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Notifications</h3>
            <p className="text-gray-600">
              NGOs receive instant notifications about available food donations in their area.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-4">
              <Recycle size={32} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Efficient Collection</h3>
            <p className="text-gray-600">
              Our smart routing algorithm helps NGOs collect food efficiently using Dijkstra's algorithm.
            </p>
          </div>
        </div>
      </div>
      
      {/* Stats Section */}
      <div className="bg-green-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Making an Impact Together</h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-green-600 mb-2">1,000+</p>
              <p className="text-gray-700">Meals Saved Daily</p>
            </div>
            
            <div>
              <p className="text-4xl font-bold text-green-600 mb-2">200+</p>
              <p className="text-gray-700">Participating Restaurants</p>
            </div>
            
            <div>
              <p className="text-4xl font-bold text-green-600 mb-2">50+</p>
              <p className="text-gray-700">NGO Partners</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="py-16 container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Join the Movement Today</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Whether you're a restaurant with surplus food or an NGO helping those in need, our platform connects you to make a difference.
        </p>
        <Link 
          to="/register" 
          className="bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default HomePage;