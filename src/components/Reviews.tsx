import React, { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate API call for reviews
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockReviews: Review[] = [
        {
          id: 1,
          name: 'Sarah Johnson',
          rating: 5,
          comment: 'Absolutely incredible experience! The truffle risotto was divine and the service was impeccable. This is definitely our new favorite restaurant.',
          date: '2024-01-15',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        {
          id: 2,
          name: 'Michael Chen',
          rating: 5,
          comment: 'Chef Maria\'s creativity shines through every dish. The wagyu beef was cooked to perfection and the wine pairing was spot on.',
          date: '2024-01-12',
          avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        {
          id: 3,
          name: 'Emily Rodriguez',
          rating: 5,
          comment: 'From the moment we walked in, we were treated like family. The atmosphere is perfect for special occasions and the food exceeded all expectations.',
          date: '2024-01-10',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        {
          id: 4,
          name: 'David Thompson',
          rating: 4,
          comment: 'Great ambiance and excellent service. The chocolate lava cake is a must-try! Will definitely be back for another memorable evening.',
          date: '2024-01-08',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        {
          id: 5,
          name: 'Lisa Wang',
          rating: 5,
          comment: 'Outstanding culinary artistry! Every plate was beautifully presented and bursting with flavor. The staff went above and beyond.',
          date: '2024-01-05',
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        },
        {
          id: 6,
          name: 'James Wilson',
          rating: 5,
          comment: 'Savoria delivers on every level. Fresh ingredients, innovative preparations, and a dining experience that\'s truly unforgettable.',
          date: '2024-01-03',
          avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
        }
      ];
      
      setReviews(mockReviews);
      setLoading(false);
    };

    fetchReviews();
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Guests Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Don't just take our word for it - hear from our satisfied customers
          </p>
          
          {!loading && (
            <div className="flex justify-center items-center gap-4 mb-8">
              <div className="flex gap-1">
                {renderStars(5)}
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {calculateAverageRating()}
              </span>
              <span className="text-gray-600">
                ({reviews.length} reviews)
              </span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-amber-600 border-t-transparent"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {renderStars(review.rating)}
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-amber-200" />
                  <p className="text-gray-600 leading-relaxed pl-6">
                    {review.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Create Your Own Experience?
          </h3>
          <button className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors">
            Make a Reservation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;