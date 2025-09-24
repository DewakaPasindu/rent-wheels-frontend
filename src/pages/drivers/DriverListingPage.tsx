import React from 'react';
import { Plus } from 'lucide-react';
import DriverCard from '../../components/drivers/DriverCard';
import DriverFilters from '../../components/drivers/DriverFilters';
import DriverRegistrationForm from '../../components/drivers/DriverRegistrationForm';
import { Driver } from '../../types';
import { FilterState } from '../../utils/types';
import {
  filterByExperience,
  filterByRating,
  filterBySpecialty,
  filterBySearchTerm
} from '../../utils/filters';

// Mock data with enhanced driver information
const mockDrivers = [
  {
    id: '1',
    name: 'John Smith',
    age: 35,
    experience: 10,
    license: 'DL123456',
    photo: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d',
    status: 'available' as const,
    rating: 4.8,
    specialties: ['Luxury Vehicles', 'Tour Guide', 'Long Distance'],
    userId: 'user1',
    reviewCount: 42,
    nearestTown: 'Colombo'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    age: 29,
    experience: 5,
    license: 'DL789012',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
    status: 'available' as const,
    rating: 4.5,
    specialties: ['Commercial Vehicles', 'City Expert'],
    userId: 'user2',
    reviewCount: 28,
    nearestTown: 'Kandy'
  },
  {
    id: '3',
    name: 'Michael Brown',
    age: 42,
    experience: 15,
    license: 'DL345678',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    status: 'available' as const,
    rating: 4.9,
    specialties: ['Off-road Specialist', 'Adventure Tours', 'Mountain Driving'],
    userId: 'user3',
    reviewCount: 67,
    nearestTown: 'Galle'
  }
];

export default function DriverListingPage() {
  const [drivers, setDrivers] = React.useState(mockDrivers);
  const [showRegistrationForm, setShowRegistrationForm] = React.useState(false);

  const handleFilterChange = (filters: FilterState & { nearestTown: string }) => {
    let filtered = [...mockDrivers];

    if (filters.experience) {
      filtered = filtered.filter(d => filterByExperience(filters.experience, d.experience));
    }

    if (filters.rating) {
      filtered = filtered.filter(d => filterByRating(filters.rating, d.rating));
    }

    if (filters.specialty) {
      filtered = filtered.filter(d => filterBySpecialty(filters.specialty, d.specialties));
    }

    if (filters.searchTerm) {
      filtered = filtered.filter(d => filterBySearchTerm(filters.searchTerm, d.name));
    }

    if (filters.nearestTown) {
      filtered = filtered.filter(d => d.nearestTown === filters.nearestTown);
    }

    // Sort by rating (descending)
    filtered.sort((a, b) => b.rating - a.rating);

    setDrivers(filtered);
  };

  if (showRegistrationForm) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => setShowRegistrationForm(false)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Driver Listings
          </button>
        </div>
        <DriverRegistrationForm />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Available Drivers</h1>
        <button
          onClick={() => setShowRegistrationForm(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>Become a Driver</span>
        </button>
      </div>
      
      <div className="mb-8">
        <DriverFilters onFilterChange={handleFilterChange} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map(driver => (
          <DriverCard 
            key={driver.id} 
            driver={driver}
            onHire={() => console.log('Hire driver:', driver.id)}
          />
        ))}
      </div>

      {drivers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No drivers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}