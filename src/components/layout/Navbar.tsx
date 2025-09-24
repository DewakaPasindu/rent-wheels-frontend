import React from 'react';
import { Menu, X, User, UserPlus, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import RentWheelsLogo22 from "../../pics/RentWheelsLogo (2).png"; 


export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img src={RentWheelsLogo22} alt="Rent Wheels Lanka" className="h-12 w-12" />
              <span className="text-xl font-bold text-gray-900">Rent Wheels Lanka</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/vehicles" className="text-gray-700 hover:text-blue-600 transition-colors">Vehicles</Link>
            <Link to="/drivers" className="text-gray-700 hover:text-blue-600 transition-colors">Driver</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-colors">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
            
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-6">
              {isLoggedIn ? (
                <>
                  {/* Show Availability tab only for drivers */}
                  {user?.isDriver && (
                    <Link to="/availability" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition-colors">
                      <Calendar className="h-4 w-4" />
                      <span>Availability</span>
                    </Link>
                  )}
                  <Link to="/bookings" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition-colors">
                    <Calendar className="h-4 w-4" />
                    <span>Booking</span>
                  </Link>
                  <Link to="/profile" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition-colors">
                    <User className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 text-white bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition-colors"
                  >
                    <span>Logout</span>
                  </button>
                  <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
                </>
              ) : (
                <>
                  <Link to="/register" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md transition-colors">
                    <UserPlus className="h-4 w-4" />
                    <span>Register</span>
                  </Link>
                  <Link to="/login" className="flex items-center space-x-1 text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition-colors">
                    <User className="h-4 w-4" />
                    <span>Login</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link to="/" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Home</Link>
            <Link to="/vehicles" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Vehicles</Link>
            <Link to="/drivers" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Driver</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">About</Link>
            <Link to="/contact" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Contact</Link>
            
            {isLoggedIn ? (
              <>
                {user?.isDriver && (
                  <Link to="/availability" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Availability</Link>
                )}
                <Link to="/bookings" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Booking</Link>
                <Link to="/profile" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 text-white bg-red-600 hover:bg-red-700 rounded-md mx-3 transition-colors"
                >
                  Logout
                </button>
                <div className="px-3 py-2 text-sm text-gray-600">Welcome, {user?.name}</div>
              </>
            ) : (
              <>
                <Link to="/register" className="block px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors">Register</Link>
                <Link to="/login" className="block px-3 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md mx-3 transition-colors">Login</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}