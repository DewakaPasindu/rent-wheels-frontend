import React from 'react';
import { Star, Eye, Calendar, User, Car, Users, History } from 'lucide-react';
import { Review } from '../../types';

export default function ReviewManagement() {
  const [reviews] = React.useState<Review[]>([
    {
      id: '1',
      userId: 'user1',
      userName: 'John Smith',
      targetType: 'vehicle',
      targetId: 'vehicle1',
      targetName: 'Tesla Model S',
      rating: 5,
      comment: 'Excellent vehicle! Very comfortable and clean. The owner was very professional and the car was exactly as described.',
      photos: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341'
      ],
      createdAt: '2024-01-15T10:30:00Z',
      status: 'approved'
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Sarah Johnson',
      targetType: 'driver',
      targetId: 'driver1',
      targetName: 'Michael Brown',
      rating: 4,
      comment: 'Great driver! Very punctual and professional. Safe driving and knew all the best routes.',
      photos: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
        'https://images.unsplash.com/photo-1633332755192-727a05c4013d'
      ],
      createdAt: '2024-01-14T15:45:00Z',
      status: 'approved'
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'Emily Davis',
      targetType: 'vehicle',
      targetId: 'vehicle2',
      targetName: 'BMW X5',
      rating: 5,
      comment: 'Amazing experience! The vehicle was in perfect condition and the booking process was smooth.',
      photos: [],
      createdAt: '2024-01-13T09:20:00Z',
      status: 'approved'
    }
  ]);

  const [selectedReview, setSelectedReview] = React.useState<Review | null>(null);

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

  const getAverageRating = () => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating as keyof typeof distribution]++;
    });
    return distribution;
  };

  const ratingDistribution = getRatingDistribution();

  return (
    <div className="p-6">
      <div className="flex items-center mb-8">
        <History className="h-8 w-8 text-gray-800 mr-3" />
        <h1 className="text-3xl font-bold text-gray-900">Review History</h1>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-900">{reviews.length}</p>
            </div>
            <Star className="h-8 w-8 text-yellow-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Average Rating</p>
              <p className="text-2xl font-bold text-yellow-600">{getAverageRating()}</p>
            </div>
            <div className="flex items-center">
              <Star className="h-6 w-6 text-yellow-400 fill-current" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Vehicle Reviews</p>
              <p className="text-2xl font-bold text-blue-600">
                {reviews.filter(r => r.targetType === 'vehicle').length}
              </p>
            </div>
            <Car className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Driver Reviews</p>
              <p className="text-2xl font-bold text-green-600">
                {reviews.filter(r => r.targetType === 'driver').length}
              </p>
            </div>
            <Users className="h-8 w-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold mb-4">Rating Distribution</h3>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1].map(rating => (
            <div key={rating} className="flex items-center">
              <span className="w-8 text-sm">{rating}</span>
              <Star className="h-4 w-4 text-yellow-400 fill-current mx-2" />
              <div className="flex-1 bg-gray-200 rounded-full h-2 mr-4">
                <div 
                  className="bg-yellow-400 h-2 rounded-full" 
                  style={{ 
                    width: `${reviews.length > 0 ? (ratingDistribution[rating as keyof typeof ratingDistribution] / reviews.length) * 100 : 0}%` 
                  }}
                ></div>
              </div>
              <span className="text-sm text-gray-600 w-8">
                {ratingDistribution[rating as keyof typeof ratingDistribution]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews List */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">All Reviews</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Review Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Target
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reviews.map((review) => (
                <tr key={review.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {review.userName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {review.comment.substring(0, 50)}...
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {review.targetType === 'vehicle' ? (
                        <Car className="h-5 w-5 text-blue-500 mr-2" />
                      ) : (
                        <Users className="h-5 w-5 text-green-500 mr-2" />
                      )}
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {review.targetName}
                        </div>
                        <div className="text-sm text-gray-500">
                          {review.targetType}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-600">
                        {review.rating}/5
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(review.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setSelectedReview(review)}
                      className="text-blue-600 hover:text-blue-900 flex items-center"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Detail Modal */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Review Details</h2>
                <button
                  onClick={() => setSelectedReview(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Review Information</h3>
                    <div className="space-y-2">
                      <p><strong>Reviewer:</strong> {selectedReview.userName}</p>
                      <p><strong>Target:</strong> {selectedReview.targetName} ({selectedReview.targetType})</p>
                      <p><strong>Date:</strong> {new Date(selectedReview.createdAt).toLocaleDateString()}</p>
                      <div className="flex items-center">
                        <strong className="mr-2">Rating:</strong>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < selectedReview.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="ml-2">({selectedReview.rating}/5)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Status</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedReview.status)}`}>
                      {selectedReview.status.charAt(0).toUpperCase() + selectedReview.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Comment</h3>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                    {selectedReview.comment}
                  </p>
                </div>

                {selectedReview.photos.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Photos ({selectedReview.photos.length})</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedReview.photos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Review photo ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border"
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}