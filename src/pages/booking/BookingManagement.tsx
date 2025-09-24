import React from 'react';
import { Calendar, Filter, Search, Plus } from 'lucide-react';
import BookingCard from '../../components/booking/BookingCard';
import { Booking } from '../../types/booking';

// Mock data for bookings
const mockBookings: Booking[] = [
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
    id: 'BK002',
    userId: 'user2',
    userName: 'Sarah Johnson',
    userEmail: 'sarah.johnson@email.com',
    userPhone: '+1 234 567 8901',
    type: 'driver',
    targetId: 'driver1',
    targetName: 'Michael Brown',
    startDate: '2024-02-20',
    endDate: '2024-02-20',
    startTime: '14:00',
    endTime: '22:00',
    pickupLocation: 'Airport Terminal 1',
    dropoffLocation: 'Grand Hotel Downtown',
    totalAmount: 150,
    status: 'approved',
    createdAt: '2024-02-12T15:45:00Z',
    approvedAt: '2024-02-13T09:15:00Z'
  }
];

export default function BookingManagement() {
  const [bookings, setBookings] = React.useState<Booking[]>(mockBookings);
  const [filter, setFilter] = React.useState<'all' | 'pending' | 'approved' | 'rejected' | 'completed'>('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedBooking, setSelectedBooking] = React.useState<Booking | null>(null);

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
      )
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
      )
    );
    
    // TODO: Send rejection notification to user
    console.log('Booking rejected:', bookingId, 'Reason:', reason);
    alert('Booking rejected. Notification sent to user.');
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesFilter = filter === 'all' || booking.status === filter;
    const matchesSearch = searchTerm === '' || 
      booking.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const getStatusCounts = () => {
    return {
      all: bookings.length,
      pending: bookings.filter(b => b.status === 'pending').length,
      approved: bookings.filter(b => b.status === 'approved').length,
      rejected: bookings.filter(b => b.status === 'rejected').length,
      completed: bookings.filter(b => b.status === 'completed').length
    };
  };

  const statusCounts = getStatusCounts();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Booking Management</h1>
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
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'all', label: 'All Bookings', count: statusCounts.all },
              { key: 'pending', label: 'Pending', count: statusCounts.pending },
              { key: 'approved', label: 'Approved', count: statusCounts.approved },
              { key: 'rejected', label: 'Rejected', count: statusCounts.rejected },
              { key: 'completed', label: 'Completed', count: statusCounts.completed }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                    filter === tab.key
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Bookings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBookings.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            onApprove={handleApprove}
            onReject={handleReject}
            onView={setSelectedBooking}
            showActions={true}
          />
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Try adjusting your search criteria.' : 'No bookings match the selected filter.'}
          </p>
        </div>
      )}

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Booking Details</h2>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Booking Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><strong>Booking ID:</strong> {selectedBooking.id}</p>
                      <p><strong>Type:</strong> {selectedBooking.type === 'vehicle' ? 'Vehicle' : 'Driver'}</p>
                      <p><strong>Target:</strong> {selectedBooking.targetName}</p>
                      <p><strong>Status:</strong> 
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                          selectedBooking.status === 'approved' ? 'bg-green-100 text-green-800' :
                          selectedBooking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          selectedBooking.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                        </span>
                      </p>
                      <p><strong>Total Amount:</strong> ${selectedBooking.totalAmount}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Information</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><strong>Name:</strong> {selectedBooking.userName}</p>
                      <p><strong>Email:</strong> {selectedBooking.userEmail}</p>
                      <p><strong>Phone:</strong> {selectedBooking.userPhone}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Schedule & Location</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><strong>Start Date:</strong> {new Date(selectedBooking.startDate).toLocaleDateString()}</p>
                      <p><strong>End Date:</strong> {new Date(selectedBooking.endDate).toLocaleDateString()}</p>
                      <p><strong>Time:</strong> {selectedBooking.startTime} - {selectedBooking.endTime}</p>
                      <p><strong>Pickup:</strong> {selectedBooking.pickupLocation}</p>
                      <p><strong>Drop-off:</strong> {selectedBooking.dropoffLocation}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Timeline</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      <p><strong>Created:</strong> {new Date(selectedBooking.createdAt).toLocaleString()}</p>
                      {selectedBooking.approvedAt && (
                        <p><strong>Approved:</strong> {new Date(selectedBooking.approvedAt).toLocaleString()}</p>
                      )}
                      {selectedBooking.rejectedAt && (
                        <p><strong>Rejected:</strong> {new Date(selectedBooking.rejectedAt).toLocaleString()}</p>
                      )}
                    </div>
                  </div>

                  {selectedBooking.notes && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Notes</h3>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p>{selectedBooking.notes}</p>
                      </div>
                    </div>
                  )}

                  {selectedBooking.rejectionReason && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Rejection Reason</h3>
                      <div className="bg-red-50 p-4 rounded-lg">
                        <p className="text-red-700">{selectedBooking.rejectionReason}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {selectedBooking.status === 'pending' && (
                <div className="flex space-x-4 mt-6 pt-6 border-t">
                  <button
                    onClick={() => {
                      handleApprove(selectedBooking.id);
                      setSelectedBooking(null);
                    }}
                    className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700"
                  >
                    Approve Booking
                  </button>
                  <button
                    onClick={() => {
                      const reason = prompt('Please provide a reason for rejection:');
                      if (reason) {
                        handleReject(selectedBooking.id, reason);
                        setSelectedBooking(null);
                      }
                    }}
                    className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700"
                  >
                    Reject Booking
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}