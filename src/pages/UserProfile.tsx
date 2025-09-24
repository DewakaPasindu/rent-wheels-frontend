import React from 'react';
import { User, Car, Users, Edit, Eye, Trash2, Save, X, Calendar } from 'lucide-react';
import OwnerAvailabilityCalendar from '../components/booking/OwnerAvailabilityCalendar';

interface UserVehicle {
  id: string;
  vehicleNumber: string;
  vehicleType: string;
  make: string;
  model: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

interface UserDriverApplication {
  id: string;
  firstName: string;
  lastName: string;
  licenceNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export default function UserProfile() {
  const [isEditing, setIsEditing] = React.useState(false);
  const [showAvailabilityCalendar, setShowAvailabilityCalendar] = React.useState<{
    targetId: string;
    targetType: 'vehicle' | 'driver';
    targetName: string;
  } | null>(null);
  
  const [userData, setUserData] = React.useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    mobileNumber: '+1 234 567 8900',
    address: '123 Main Street, City, State 12345'
  });

  const [editData, setEditData] = React.useState(userData);

  // Mock data for user's vehicles
  const [userVehicles] = React.useState<UserVehicle[]>([
    {
      id: '1',
      vehicleNumber: 'ABC-1234',
      vehicleType: 'Car',
      make: 'Toyota',
      model: 'Camry',
      status: 'approved',
      submittedAt: '2024-01-15'
    },
    {
      id: '2',
      vehicleNumber: 'XYZ-5678',
      vehicleType: 'SUV',
      make: 'Honda',
      model: 'CR-V',
      status: 'pending',
      submittedAt: '2024-01-20'
    }
  ]);

  // Mock data for user's driver applications
  const [userDriverApplications] = React.useState<UserDriverApplication[]>([
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      licenceNumber: 'DL123456789',
      status: 'approved',
      submittedAt: '2024-01-10'
    }
  ]);

  const handleSave = () => {
    setUserData(editData);
    setIsEditing(false);
    // TODO: Save to backend
    console.log('Saving user data:', editData);
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSetAvailability = (targetId: string, targetType: 'vehicle' | 'driver', targetName: string) => {
    setShowAvailabilityCalendar({ targetId, targetType, targetName });
  };

  if (showAvailabilityCalendar) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => setShowAvailabilityCalendar(null)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Profile
          </button>
        </div>
        <OwnerAvailabilityCalendar
          ownerId="current-user"
          targetId={showAvailabilityCalendar.targetId}
          targetType={showAvailabilityCalendar.targetType}
          targetName={showAvailabilityCalendar.targetName}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <User className="h-8 w-8 text-blue-600 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Profile Information</h2>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-800"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-1 text-green-600 hover:text-green-800"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleChange}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{userData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <p className="text-gray-900">{userData.email}</p>
                <p className="text-xs text-gray-500">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={editData.mobileNumber}
                    onChange={handleChange}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{userData.mobileNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                {isEditing ? (
                  <textarea
                    name="address"
                    value={editData.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{userData.address}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* User's Vehicles and Driver Applications */}
        <div className="lg:col-span-2 space-y-8">
          {/* User's Vehicles */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <Car className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">My Vehicles</h2>
            </div>

            {userVehicles.length > 0 ? (
              <div className="space-y-4">
                {userVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {vehicle.make} {vehicle.model}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {vehicle.vehicleNumber} • {vehicle.vehicleType}
                        </p>
                        <p className="text-xs text-gray-500">
                          Submitted: {new Date(vehicle.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                          {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                        </span>
                        <div className="flex space-x-1">
                          {vehicle.status === 'approved' && (
                            <button 
                              onClick={() => handleSetAvailability(vehicle.id, 'vehicle', `${vehicle.make} ${vehicle.model}`)}
                              className="p-1 text-green-600 hover:text-green-800"
                              title="Set Availability"
                            >
                              <Calendar className="h-4 w-4" />
                            </button>
                          )}
                          <button className="p-1 text-blue-600 hover:text-blue-800">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-gray-600 hover:text-gray-800">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-red-600 hover:text-red-800">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No vehicles registered yet.</p>
            )}
          </div>

          {/* User's Driver Applications */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <Users className="h-6 w-6 text-blue-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-800">My Driver Applications</h2>
            </div>

            {userDriverApplications.length > 0 ? (
              <div className="space-y-4">
                {userDriverApplications.map((application) => (
                  <div key={application.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {application.firstName} {application.lastName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Licence: {application.licenceNumber}
                        </p>
                        <p className="text-xs text-gray-500">
                          Submitted: {new Date(application.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                          {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                        </span>
                        <div className="flex space-x-1">
                          {application.status === 'approved' && (
                            <button 
                              onClick={() => handleSetAvailability(application.id, 'driver', `${application.firstName} ${application.lastName}`)}
                              className="p-1 text-green-600 hover:text-green-800"
                              title="Set Availability"
                            >
                              <Calendar className="h-4 w-4" />
                            </button>
                          )}
                          <button className="p-1 text-blue-600 hover:text-blue-800">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-gray-600 hover:text-gray-800">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="p-1 text-red-600 hover:text-red-800">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No driver applications submitted yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}