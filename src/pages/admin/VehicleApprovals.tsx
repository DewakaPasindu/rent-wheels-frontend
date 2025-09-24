import React from 'react';
import { CheckCircle, XCircle, Eye, X } from 'lucide-react';
import { Vehicle } from '../../types';

interface VehicleWithDetails extends Vehicle {
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  vehicleNumber: string;
  vehicleColor: string;
  seatingCapacity: number;
  driverAvailability: string;
  revenueLicense: string;
  insuranceCard: string;
  vehiclePhotos: {
    interior: string[];
    front: string[];
    back: string[];
    leftSide: string[];
    rightSide: string[];
  };
  submittedAt: string;
}

export default function VehicleApprovals() {
  const [pendingVehicles, setPendingVehicles] = React.useState<VehicleWithDetails[]>([
    {
      id: '1',
      make: 'BMW',
      model: 'X5',
      year: 2023,
      type: 'suv',
      pricePerDay: 250,
      images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e'],
      status: 'pending',
      features: ['Leather Seats', 'Panoramic Roof', 'Premium Sound'],
      ownerId: 'owner1',
      ownerName: 'John Doe',
      ownerEmail: 'john.doe@email.com',
      ownerPhone: '+1 234 567 8900',
      vehicleNumber: 'ABC-1234',
      vehicleColor: 'Black',
      seatingCapacity: 7,
      driverAvailability: 'With Driver',
      revenueLicense: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f',
      insuranceCard: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c',
      vehiclePhotos: {
        interior: [
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341',
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70'
        ],
        front: ['https://images.unsplash.com/photo-1555215695-3004980ad54e'],
        back: ['https://images.unsplash.com/photo-1549399542-7e3f8b79c341'],
        leftSide: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70'],
        rightSide: ['https://images.unsplash.com/photo-1555215695-3004980ad54e']
      },
      submittedAt: '2024-01-15T10:30:00Z'
    }
  ]);

  const [selectedVehicle, setSelectedVehicle] = React.useState<VehicleWithDetails | null>(null);

  const handleApprove = (id: string) => {
    setPendingVehicles(prev => prev.filter(vehicle => vehicle.id !== id));
    setSelectedVehicle(null);
    // TODO: Send approval notification
    alert('Vehicle approved successfully!');
  };

  const handleReject = (id: string) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      setPendingVehicles(prev => prev.filter(vehicle => vehicle.id !== id));
      setSelectedVehicle(null);
      // TODO: Send rejection notification with reason
      alert('Vehicle rejected successfully!');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Vehicle Approval Requests</h1>
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="grid grid-cols-1 gap-4 p-6">
          {pendingVehicles.map(vehicle => (
            <div key={vehicle.id} className="border rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <img 
                  src={vehicle.images[0]} 
                  alt={`${vehicle.make} ${vehicle.model}`}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{vehicle.make} {vehicle.model} ({vehicle.year})</h3>
                  <p className="text-gray-600">Owner: {vehicle.ownerName}</p>
                  <p className="text-gray-600">Vehicle Number: {vehicle.vehicleNumber}</p>
                  <p className="text-gray-600">Type: {vehicle.type} • Price: ${vehicle.pricePerDay}/day</p>
                  <p className="text-sm text-gray-500">
                    Submitted: {new Date(vehicle.submittedAt).toLocaleDateString()}
                  </p>
                  <div className="mt-2">
                    <p className="text-sm font-medium">Features:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {vehicle.features.map((feature, index) => (
                        <span key={index} className="bg-gray-100 px-2 py-1 rounded-md text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-md hover:bg-blue-200"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <button
                    onClick={() => handleApprove(vehicle.id)}
                    className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-2 rounded-md hover:bg-green-200"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleReject(vehicle.id)}
                    className="flex items-center space-x-1 bg-red-100 text-red-700 px-3 py-2 rounded-md hover:bg-red-200"
                  >
                    <XCircle className="h-4 w-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vehicle Details Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Vehicle Details - {selectedVehicle.make} {selectedVehicle.model}
                </h2>
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Owner Information */}
                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Owner Information</h3>
                    <div className="space-y-2">
                      <p><strong>Name:</strong> {selectedVehicle.ownerName}</p>
                      <p><strong>Email:</strong> {selectedVehicle.ownerEmail}</p>
                      <p><strong>Phone:</strong> {selectedVehicle.ownerPhone}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Vehicle Information</h3>
                    <div className="space-y-2">
                      <p><strong>Vehicle Number:</strong> {selectedVehicle.vehicleNumber}</p>
                      <p><strong>Color:</strong> {selectedVehicle.vehicleColor}</p>
                      <p><strong>Seating Capacity:</strong> {selectedVehicle.seatingCapacity}</p>
                      <p><strong>Driver Availability:</strong> {selectedVehicle.driverAvailability}</p>
                      <p><strong>Year:</strong> {selectedVehicle.year}</p>
                      <p><strong>Type:</strong> {selectedVehicle.type}</p>
                      <p><strong>Price per Day:</strong> ${selectedVehicle.pricePerDay}</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedVehicle.features.map((feature, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Documents and Photos */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Required Documents</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-medium mb-2">Revenue License</p>
                        <img 
                          src={selectedVehicle.revenueLicense} 
                          alt="Revenue License"
                          className="w-full h-32 object-cover rounded border"
                        />
                      </div>
                      <div>
                        <p className="font-medium mb-2">Insurance Card</p>
                        <img 
                          src={selectedVehicle.insuranceCard} 
                          alt="Insurance Card"
                          className="w-full h-32 object-cover rounded border"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Vehicle Photos</h3>
                    {Object.entries(selectedVehicle.vehiclePhotos).map(([category, photos]) => (
                      <div key={category} className="mb-4">
                        <p className="font-medium mb-2 capitalize">{category.replace(/([A-Z])/g, ' $1')}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {photos.map((photo, index) => (
                            <img 
                              key={index}
                              src={photo} 
                              alt={`${category} ${index + 1}`}
                              className="w-full h-24 object-cover rounded border"
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 mt-8 pt-6 border-t">
                <button
                  onClick={() => handleApprove(selectedVehicle.id)}
                  className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>Approve Vehicle</span>
                </button>
                <button
                  onClick={() => handleReject(selectedVehicle.id)}
                  className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700"
                >
                  <XCircle className="h-5 w-5" />
                  <span>Reject Vehicle</span>
                </button>
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="flex items-center space-x-2 bg-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-400"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}