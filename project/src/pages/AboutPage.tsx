import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Globe, Award } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">About FoodShare</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Our mission is to reduce food waste and hunger by connecting food donors with organizations that help those in need.
          </p>
        </div>
      </div>
      
      {/* Mission Section */}
      <div className="py-16 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 mb-6">
            FoodShare was founded with a simple but powerful mission: to create a world where good food never goes to waste. We believe that by connecting those with surplus food to those who need it, we can make a significant impact on both food waste and hunger.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Every day, tons of perfectly edible food is thrown away while many people go hungry. Our platform bridges this gap by providing an easy-to-use system for hotels, restaurants, and individuals to donate their surplus food to NGOs and community organizations.
          </p>
        </div>
      </div>
      
      {/* Values Section */}
      <div className="bg-green-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <Leaf className="text-green-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Environmental Sustainability</h3>
              </div>
              <p className="text-gray-600">
                By reducing food waste, we help decrease greenhouse gas emissions and conserve the resources used in food production.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <Heart className="text-green-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Community Support</h3>
              </div>
              <p className="text-gray-600">
                We believe in strengthening communities by ensuring that surplus food reaches those who need it most.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <Globe className="text-green-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Global Impact</h3>
              </div>
              <p className="text-gray-600">
                Our vision extends beyond local communities. We aim to create a global movement against food waste.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-full mr-4">
                  <Award className="text-green-600" size={24} />
                </div>
                <h3 className="text-xl font-semibold">Innovation</h3>
              </div>
              <p className="text-gray-600">
                We use technology like Dijkstra's algorithm to optimize food collection routes, making the process efficient for all parties.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* How It Works Section */}
      <div className="py-16 container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">How It Works</h2>
          
          <div className="space-y-8">
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Registration</h3>
                <p className="text-gray-700">
                  Hotels, restaurants, and individuals register on our platform, providing their contact details and location information.
                </p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Food Donation</h3>
                <p className="text-gray-700">
                  When donors have surplus food, they log into the platform and enter details about the food type, quantity, and expiry time.
                </p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">NGO Notification</h3>
                <p className="text-gray-700">
                  NGOs receive real-time notifications about available donations in their area.
                </p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                  4
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Optimized Collection</h3>
                <p className="text-gray-700">
                  Our system uses Dijkstra's algorithm to calculate the most efficient route for NGOs to collect food from multiple locations.
                </p>
              </div>
            </div>
            
            <div className="flex">
              <div className="flex-shrink-0 mr-4">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-600 text-white font-bold">
                  5
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Distribution</h3>
                <p className="text-gray-700">
                  NGOs distribute the collected food to those in need, ensuring that good food serves its purpose rather than going to waste.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Us in Making a Difference</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you're a food business with surplus or an organization helping those in need, we invite you to be part of our mission.
          </p>
          <Link 
            to="/register" 
            className="bg-white text-green-600 px-6 py-3 rounded-md font-medium hover:bg-green-50 transition"
          >
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;