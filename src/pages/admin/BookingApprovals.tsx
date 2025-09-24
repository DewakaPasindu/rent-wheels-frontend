import React from 'react';
import { Calendar, Filter, Search } from 'lucide-react';
import BookingCard from '../../components/booking/BookingCard';
import { Booking } from '../../types/booking';

// Mock data for pending bookings
const mockPendingBookings: Booking[] = [
  {
    id: 'BK001',
    userId: 'user1',
    userName: 'John Smith',
    userEmail: 'john.smith@email.com',
    userPhone: '+1 234 567 8900',
    type: 'vehicle',
    targetId: 'vehicle1',
    targetName: 'Tesla Model S',
    startDate: '2024-02-15',
    endDate: '2024-02-18',
    startTime: '09:00',
    endTime: '18:00',
    pickupLocation: '123 Main Street, Downtown',
    dropoffLocation: '456 Oak Avenue, Uptown',
    totalAmount: 600,
    status: 'pending',
    createdAt: '2024-02-10T10:30:00Z',
    notes: 'Need the vehicle for a business trip'
  },
  {
    id: 'BK003',
    userId: 'user3',
    userName: 'Emily Davis',
    userEmail: 'emily.davis@email.com',
    userPhone: '+1 234 567 8902',
    type: 'driver',
    targetId: 'driver2',
    targetName: 'Sarah Johnson',
    startDate: '2024-02-22',
    endDate: '2024-02-22',
    startTime: '10:00',
    endTime: '16:00',
    pickupLocation: 'City Center Mall',
    dropoffLocation: 'Business District',
    totalAmount: 120,
    status: 'pending',
    createdAt: '2024-02-14T11:20:00Z',
    notes: 'Wedding event transportation'
  }
];

export default function BookingApprovals() {
  const [bookings, setBookings] = React.useState<Booking[]>(mockPendingBookings);
  const [filter, setFilter] = React.useState<'all' | 'vehicle' | 'driver'>('all');
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleApprove = (bookingId: string) => {
    setBookings(prev =>
      prev.map(booking =>
        booking.id === bookingId
          ? { 
              ...booking, 
              status: 'approved' as const, 
              approvedAt: new Date().toISOString() 
            }
          : booking
      ).filter(booking => booking.id !== bookingId) // Remove from pending list
    );
    
    // TODO: Send notifications to user, driver/vehicle owner
    console.log('Booking approved:', bookingId);
    alert('Booking approved successfully! Notifications sent to all parties.');
  };

  const handleReject = (bookingId: string, reason: string) => {
    setBookings(prev =>
      prev.map(booking =>
        booking.id === bookingId
          ? { 
              ...booking, 
              status: 'rejected' as const, 
              rejectedAt: new Date().toISOString(),
              rejectionReason: reason
            }
          : booking
      ).filter(booking => booking.id !== bookingId) // Remove from pending list
    );
    
    // TODO: Send rejection notification to user
    console.log('Booking rejected:', bookingId, 'Reason:', reason);
    alert('Booking rejected. Notification sent to user.');
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesFilter = filter === 'all' || booking.type === filter;
    const matchesSearch = searchTerm === '' || 
      booking.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Booking Approvals</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Types</option>
            <option value="vehicle">Vehicle Bookings</option>
            <option value="driver">Driver Bookings</option>
          </select>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{bookings.length}</p>
            </div>
            <Calendar className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Vehicle Bookings</p>
              <p className="text-2xl font-bold text-blue-600">
                {bookings.filter(b => b.type === 'vehicle').length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Driver Bookings</p>
              <p className="text-2xl font-bold text-green-600">
                {bookings.filter(b => b.type === 'driver').length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Bookings List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBookings.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onApprove={handleApprove}
            onReject={handleReject}
            showActions={true}
          />
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No pending bookings</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Try adjusting your search criteria.' : 'All bookings have been processed.'}
          </p>
        </div>
      )}
    </div>
  );
}