import React from 'react';
import { Plus } from 'lucide-react';
import VehicleCard from '../../components/vehicles/VehicleCard';
import VehicleFilters from '../../components/vehicles/VehicleFilters';
import VehicleRegistrationForm from '../../components/vehicles/VehicleRegistrationForm';
import { Vehicle } from '../../types';

// Mock data with enhanced vehicle information
const mockVehicles = [
  {
    id: '1',
    make: 'BMW',
    model: '520D',
    year: 2023,
    type: 'car' as const,
    pricePerDay: 15000,
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e'],
    status: 'available' as const,
    features: ['Autopilot', 'Electric', 'Premium Sound', 'Heated Seats'],
    ownerId: 'owner1',
    rating: 4.8,
    reviewCount: 24,
    nearestTown: 'Colombo',
    hasAC: true
  },
  {
    id: '2',
    make: 'Range Rover',
    model: 'Sport',
    year: 2023,
    type: 'suv' as const,
    pricePerDay: 300,
    images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70'],
    status: 'available' as const,
    features: ['4x4', 'Leather Seats', 'Panoramic Roof', 'Premium Sound'],
    ownerId: 'owner2',
    rating: 4.9,
    reviewCount: 18,
    nearestTown: 'Kandy',
    hasAC: true
  },
  {
    id: '3',
    make: 'BMW',
    model: 'X5',
    year: 2022,
    type: 'suv' as const,
    pricePerDay: 250,
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e'],
    status: 'available' as const,
    features: ['Leather Seats', 'Panoramic Roof', 'Premium Sound', 'Navigation'],
    ownerId: 'owner3',
    rating: 4.7,
    reviewCount: 31,
    nearestTown: 'Galle',
    hasAC: true
  },
  {
    id: '4',
    make: 'Toyota',
    model: 'Hiace',
    year: 2021,
    type: 'van' as const,
    pricePerDay: 120,
    images: ['https://images.unsplash.com/photo-1544620347-c4fd4a3d5957'],
    status: 'available' as const,
    features: ['15 Seater', 'Luggage Space', 'Comfortable Seats'],
    ownerId: 'owner4',
    rating: 4.5,
    reviewCount: 12,
    nearestTown: 'Negombo',
    hasAC: false
  }
];

export default function VehicleListingPage() {
  const [vehicles, setVehicles] = React.useState(mockVehicles);
  const [showRegistrationForm, setShowRegistrationForm] = React.useState(false);

  const handleFilterChange = (filters: any) => {
    let filtered = [...mockVehicles];

    if (filters.type) {
      filtered = filtered.filter(v => v.type === filters.type);
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(v => {
        if (max) {
          return v.pricePerDay >= min && v.pricePerDay <= max;
        }
        return v.pricePerDay >= min;
      });
    }

    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      filtered = filtered.filter(v => 
        v.make.toLowerCase().includes(term) || 
        v.model.toLowerCase().includes(term)
      );
    }

    if (filters.nearestTown) {
      filtered = filtered.filter(v => v.nearestTown === filters.nearestTown);
    }

    if (filters.acPreference) {
      if (filters.acPreference === 'ac') {
        filtered = filtered.filter(v => v.hasAC);
      } else if (filters.acPreference === 'non-ac') {
        filtered = filtered.filter(v => !v.hasAC);
      }
    }

    // Sort by rating (descending)
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    setVehicles(filtered);
  };

  if (showRegistrationForm) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => setShowRegistrationForm(false)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Vehicle Listings
          </button>
        </div>
        <VehicleRegistrationForm />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Available Vehicles</h1>
        <button
          onClick={() => setShowRegistrationForm(true)}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-colors font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>Add Own Vehicle</span>
        </button>
      </div>
      
      <div className="mb-8">
        <VehicleFilters onFilterChange={handleFilterChange} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map(vehicle => (
          <VehicleCard 
            key={vehicle.id} 
            vehicle={vehicle}
            onBook={() => console.log('Book vehicle:', vehicle.id)}
          />
        ))}
      </div>

      {vehicles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No vehicles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}