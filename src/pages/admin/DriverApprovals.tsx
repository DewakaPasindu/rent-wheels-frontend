import React from 'react';
import { CheckCircle, XCircle, Eye, X } from 'lucide-react';
import { Driver } from '../../types';

interface DriverWithDetails extends Driver {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  address: string;
  drivingLicenceNumber: string;
  userNIC: string;
  gender: string;
  languages: string[];
  vehicleClasses: string[];
  nearestTowns: string[];
  frontLicence: string;
  backLicence: string;
  submittedAt: string;
}

export default function DriverApprovals() {
  const [pendingDrivers, setPendingDrivers] = React.useState<DriverWithDetails[]>([
    {
      id: '1',
      name: 'Michael Johnson',
      firstName: 'Michael',
      lastName: 'Johnson',
      age: 32,
      experience: 8,
      license: 'DL789012',
      photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36',
      status: 'pending',
      rating: 0,
      specialties: ['Luxury Vehicles', 'Long Distance', 'Tour Guide'],
      userId: 'user1',
      email: 'michael.johnson@email.com',
      mobileNumber: '+1 234 567 8901',
      address: '123 Main Street, Colombo, Sri Lanka',
      drivingLicenceNumber: 'DL789012345',
      userNIC: '123456789V',
      gender: 'Male',
      languages: ['English', 'Sinhala', 'Tamil'],
      vehicleClasses: ['B', 'C1', 'D1'],
      nearestTowns: ['Colombo', 'Kandy'],
      frontLicence: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f',
      backLicence: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c',
      submittedAt: '2024-01-15T10:30:00Z'
    }
  ]);

  const [selectedDriver, setSelectedDriver] = React.useState<DriverWithDetails | null>(null);

  const vehicleClassNames = {
    'A1': 'Light Motor Cycles (≤100CC)',
    'A': 'Motorcycles (>100CC)',
    'B1': 'Motor Tricycle or Van',
    'B': 'Dual Purpose Motor Vehicle',
    'C1': 'Light Motor Lorry',
    'C': 'Motor Lorry',
    'CE': 'Heavy Motor Lorry with Trailer',
    'D1': 'Light Motor Coach',
    'D': 'Motor Coach',
    'DE': 'Heavy Motor Coach',
    'G1': 'Hand Tractors',
    'G': 'Land Vehicle (Agricultural)',
    'J': 'Special Purpose Vehicle'
  };

  const handleApprove = (id: string) => {
    setPendingDrivers(prev => prev.filter(driver => driver.id !== id));
    setSelectedDriver(null);
    // TODO: Send approval notification
    alert('Driver approved successfully!');
  };

  const handleReject = (id: string) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      setPendingDrivers(prev => prev.filter(driver => driver.id !== id));
      setSelectedDriver(null);
      // TODO: Send rejection notification with reason
      alert('Driver rejected successfully!');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Driver Approval Requests</h1>
      
      <div className="bg-white rounded-lg shadow-md">
        <div className="grid grid-cols-1 gap-4 p-6">
          {pendingDrivers.map(driver => (
            <div key={driver.id} className="border rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <img 
                  src={driver.photo} 
                  alt={driver.name}
                  className="w-32 h-32 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{driver.name}</h3>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <p className="text-gray-600">Age: {driver.age}</p>
                    <p className="text-gray-600">Experience: {driver.experience} years</p>
                    <p className="text-gray-600">License: {driver.license}</p>
                    <p className="text-gray-600">Email: {driver.email}</p>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Submitted: {new Date(driver.submittedAt).toLocaleDateString()}
                  </p>
                  <div className="mt-2">
                    <p className="text-sm font-medium">Specialties:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {driver.specialties.map((specialty, index) => (
                        <span key={index} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedDriver(driver)}
                    className="flex items-center space-x-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-md hover:bg-blue-200"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  <button
                    onClick={() => handleApprove(driver.id)}
                    className="flex items-center space-x-1 bg-green-100 text-green-700 px-3 py-2 rounded-md hover:bg-green-200"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => handleReject(driver.id)}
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

      {/* Driver Details Modal */}
      {selectedDriver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Driver Details - {selectedDriver.name}
                </h2>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Personal Information */}
                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                    <div className="space-y-2">
                      <p><strong>Full Name:</strong> {selectedDriver.firstName} {selectedDriver.lastName}</p>
                      <p><strong>Email:</strong> {selectedDriver.email}</p>
                      <p><strong>Mobile:</strong> {selectedDriver.mobileNumber}</p>
                      <p><strong>NIC:</strong> {selectedDriver.userNIC}</p>
                      <p><strong>Gender:</strong> {selectedDriver.gender}</p>
                      <p><strong>Age:</strong> {selectedDriver.age} years</p>
                      <p><strong>Experience:</strong> {selectedDriver.experience} years</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Address</h3>
                    <p>{selectedDriver.address}</p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Nearest Towns</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDriver.nearestTowns.map((town, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm">
                          {town}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDriver.languages.map((language, index) => (
                        <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded-md text-sm">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div className="space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Driving License</h3>
                    <p><strong>License Number:</strong> {selectedDriver.drivingLicenceNumber}</p>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div>
                        <p className="font-medium mb-2">Front Side</p>
                        <img 
                          src={selectedDriver.frontLicence} 
                          alt="License Front"
                          className="w-full h-32 object-cover rounded border"
                        />
                      </div>
                      <div>
                        <p className="font-medium mb-2">Back Side</p>
                        <img 
                          src={selectedDriver.backLicence} 
                          alt="License Back"
                          className="w-full h-32 object-cover rounded border"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Vehicle Classes</h3>
                    <div className="space-y-2">
                      {selectedDriver.vehicleClasses.map((classId, index) => (
                        <div key={index} className="bg-white p-2 rounded border">
                          <span className="font-medium text-blue-600">Class {classId}:</span>
                          <span className="ml-2 text-sm">
                            {vehicleClassNames[classId as keyof typeof vehicleClassNames] || classId}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedDriver.specialties.map((specialty, index) => (
                        <span key={index} className="bg-purple-100 text-purple-800 px-2 py-1 rounded-md text-sm">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3">Profile Photo</h3>
                    <img 
                      src={selectedDriver.photo} 
                      alt={selectedDriver.name}
                      className="w-48 h-48 object-cover rounded-lg border mx-auto"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 mt-8 pt-6 border-t">
                <button
                  onClick={() => handleApprove(selectedDriver.id)}
                  className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>Approve Driver</span>
                </button>
                <button
                  onClick={() => handleReject(selectedDriver.id)}
                  className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700"
                >
                  <XCircle className="h-5 w-5" />
                  <span>Reject Driver</span>
                </button>
                <button
                  onClick={() => setSelectedDriver(null)}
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