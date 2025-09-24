import React from 'react';
import { Calendar, Clock, MapPin, Star, Eye, MessageSquare } from 'lucide-react';
import BookingCard from '../../components/booking/BookingCard';
import BookingReviewForm from '../../components/booking/BookingReviewForm';
import { Booking, BookingReview } from '../../types/booking';

// Mock data for user's bookings
const mockUserBookings: Booking[] = [
  {
    id: 'BK001',
    userId: 'current-user',
    userName: 'Current User',
    userEmail: 'user@email.com',
    userPhone: '+1 234 567 8900',
    type: 'vehicle',
    targetId: 'vehicle1',
    targetName: 'Tesla Model S',
    startDate: '2024-02-25',
    endDate: '2024-02-28',
    startTime: '09:00',
    endTime: '18:00',
    pickupLocation: '123 Main Street',
    dropoffLocation: '456 Oak Avenue',
    totalAmount: 600,
    status: 'approved',
    createdAt: '2024-02-10T10:30:00Z',
    approvedAt: '2024-02-11T09:15:00Z'
  },
  {
    id: 'BK002',
    userId: 'current-user',
    userName: 'Current User',
    userEmail: 'user@email.com',
    userPhone: '+1 234 567 8900',
    type: 'driver',
    targetId: 'driver1',
    targetName: 'Michael Brown',
    startDate: '2024-01-15',
    endDate: '2024-01-15',
    startTime: '14:00',
    endTime: '22:00',
    pickupLocation: 'Airport Terminal 1',
    dropoffLocation: 'Grand Hotel Downtown',
    totalAmount: 150,
    status: 'completed',
    createdAt: '2024-01-10T15:45:00Z',
    approvedAt: '2024-01-11T09:15:00Z'
  }
];

export default function UserBookingDashboard() {
  const [bookings, setBookings] = React.useState<Booking[]>(mockUserBookings);
  const [filter, setFilter] = React.useState<'all' | 'upcoming' | 'past' | 'pending'>('all');
  const [selectedBooking, setSelectedBooking] = React.useState<Booking | null>(null);
  const [showReviewForm, setShowReviewForm] = React.useState<Booking | null>(null);

  const handleSubmitReview = (review: Partial<BookingReview>) => {
    // TODO: Submit review to backend
    console.log('Review submitted:', review);
    setShowReviewForm(null);
    alert('Review submitted successfully!');
  };

  const getFilteredBookings = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];

    switch (filter) {
      case 'upcoming':
        return bookings.filter(b => b.startDate >= today && (b.status === 'approved' || b.status === 'pending'));
      case 'past':
        return bookings.filter(b => b.endDate < today || b.status === 'completed');
      case 'pending':
        return bookings.filter(b => b.status === 'pending');
      default:
        return bookings;
    }
  };

  const filteredBookings = getFilteredBookings();

  const getStatusCounts = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    return {
      all: bookings.length,
      upcoming: bookings.filter(b => b.startDate >= today && (b.status === 'approved' || b.status === 'pending')).length,
      past: bookings.filter(b => b.endDate < today || b.status === 'completed').length,
      pending: bookings.filter(b => b.status === 'pending').length
    };
  };

  const statusCounts = getStatusCounts();

  const canReview = (booking: Booking) => {
    const now = new Date();
    const endDate = new Date(booking.endDate);
    return booking.status === 'completed' || (endDate < now && booking.status === 'approved');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
        <div className="text-sm text-gray-600">
          Total bookings: {bookings.length}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'all', label: 'All Bookings', count: statusCounts.all },
              { key: 'upcoming', label: 'Upcoming', count: statusCounts.upcoming },
              { key: 'past', label: 'Past', count: statusCounts.past },
              { key: 'pending', label: 'Pending Approval', count: statusCounts.pending }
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

      {/* Bookings List */}
      <div className="space-y-6">
        {filteredBookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-lg shadow-md border border-gray-200">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {booking.type === 'vehicle' ? 'Vehicle' : 'Driver'}: {booking.targetName}
                  </h3>
                  <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  booking.status === 'approved' ? 'bg-green-100 text-green-800' :
                  booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  booking.status === 'rejected' ? 'bg-red-100 text-red-800' :
                  booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{booking.startTime} - {booking.endTime}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{booking.pickupLocation}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-lg font-bold text-blue-600">${booking.totalAmount}</span>
                  <span className="text-sm text-gray-500 ml-2">
                    Booked: {new Date(booking.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedBooking(booking)}
                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 px-3 py-1 rounded-md border border-blue-200 hover:border-blue-300"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                  
                  {canReview(booking) && (
                    <button
                      onClick={() => setShowReviewForm(booking)}
                      className="flex items-center space-x-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md hover:bg-yellow-200"
                    >
                      <Star className="h-4 w-4" />
                      <span>Review</span>
                    </button>
                  )}
                </div>
              </div>

              {booking.notes && (
                <div className="mt-4 p-3 bg-gray-50 rounded-md">
                  <p className="text-sm text-gray-700">
                    <strong>Notes:</strong> {booking.notes}
                  </p>
                </div>
              )}

              {booking.rejectionReason && (
                <div className="mt-4 p-3 bg-red-50 rounded-md">
                  <p className="text-sm text-red-700">
                    <strong>Rejection Reason:</strong> {booking.rejectionReason}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No bookings found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filter === 'all' ? 'You haven\'t made any bookings yet.' : `No ${filter} bookings found.`}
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
                      <p><strong>Service:</strong> {selectedBooking.targetName}</p>
                      <p><strong>Status:</strong> 
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                          selectedBooking.status === 'approved' ? 'bg-green-100 text-green-800' :
                          selectedBooking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          selectedBooking.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          selectedBooking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {selectedBooking.status.charAt(0).toUpperCase() + selectedBooking.status.slice(1)}
                        </span>
                      </p>
                      <p><strong>Total Amount:</strong> ${selectedBooking.totalAmount}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Information</h3>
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
                      <p><strong>Booking Created:</strong> {new Date(selectedBooking.createdAt).toLocaleString()}</p>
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
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Notes</h3>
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

              {canReview(selectedBooking) && (
                <div className="mt-6 pt-6 border-t">
                  <button
                    onClick={() => {
                      setShowReviewForm(selectedBooking);
                      setSelectedBooking(null);
                    }}
                    className="flex items-center space-x-2 bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600"
                  >
                    <Star className="h-4 w-4" />
                    <span>Write a Review</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Review Form Modal */}
      {showReviewForm && (
        <BookingReviewForm
          bookingId={showReviewForm.id}
          targetType={showReviewForm.type}
          targetId={showReviewForm.targetId}
          targetName={showReviewForm.targetName}
          onSubmit={handleSubmitReview}
          onCancel={() => setShowReviewForm(null)}
        />
      )}
    </div>
  );
}