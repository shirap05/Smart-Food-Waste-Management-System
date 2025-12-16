import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { currentUser, logout, isAuthenticated } = useAuth();

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold">
          <Utensils size={24} />
          <span>FoodShare</span>
        </Link>
        
        <div className="flex items-center space-x-6">
          <Link to="/" className="hover:text-green-200">Home</Link>
          <Link to="/about" className="hover:text-green-200">About</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hover:text-green-200">Dashboard</Link>
              {currentUser?.userType === 'ngo' && (
                <Link to="/route-planner" className="hover:text-green-200">Route Planner</Link>
              )}
              <div className="flex items-center space-x-2">
                <User size={18} />
                <span>{currentUser?.name}</span>
              </div>
              <button 
                onClick={logout}
                className="flex items-center space-x-1 hover:text-green-200"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-green-200">Login</Link>
              <Link 
                to="/register" 
                className="bg-white text-green-600 px-4 py-2 rounded-md hover:bg-green-100"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;