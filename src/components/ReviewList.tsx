'use client';

import { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, MessageCircle, User, Calendar } from 'lucide-react';
import { Review } from '@/types';

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: '0x1',
    dapp_id: '0x1',
    reviewer: '0x456',
    sui_ns_name: 'alice.sui',
    rating: 5,
    title: 'Excellent DEX experience',
    review_text: 'SuiSwap has been fantastic! The UI is clean, transactions are fast, and the fees are reasonable. I love how it integrates seamlessly with my Sui wallet.',
    pros: ['Fast transactions', 'Low fees', 'Great UI', 'Good liquidity'],
    cons: ['Limited token pairs'],
    media_urls: [],
    helpful_count: 12,
    not_helpful_count: 1,
    has_developer_response: true,
    created_at: Date.now() - 86400000 * 5,
    updated_at: Date.now() - 86400000 * 5,
  },
  {
    id: '0x2',
    dapp_id: '0x1',
    reviewer: '0x789',
    sui_ns_name: 'bob.sui',
    rating: 4,
    title: 'Solid platform with room for improvement',
    review_text: 'Overall a good DEX. The yield farming opportunities are great, but I wish there were more educational resources for new users.',
    pros: ['Yield farming', 'Security', 'Community'],
    cons: ['Learning curve', 'Documentation could be better'],
    media_urls: [],
    helpful_count: 8,
    not_helpful_count: 2,
    has_developer_response: false,
    created_at: Date.now() - 86400000 * 10,
    updated_at: Date.now() - 86400000 * 10,
  },
  {
    id: '0x3',
    dapp_id: '0x1',
    reviewer: '0xabc',
    sui_ns_name: 'charlie.sui',
    rating: 5,
    title: 'Best DEX on Sui!',
    review_text: 'Absolutely love SuiSwap! The interface is intuitive, gas fees are minimal, and the transaction speeds are incredible. Perfect for DeFi enthusiasts.',
    pros: ['Lightning fast', 'User-friendly', 'Low gas fees', 'Great support'],
    cons: [],
    media_urls: [],
    helpful_count: 15,
    not_helpful_count: 0,
    has_developer_response: true,
    created_at: Date.now() - 86400000 * 3,
    updated_at: Date.now() - 86400000 * 3,
  },
  {
    id: '0x4',
    dapp_id: '0x1',
    reviewer: '0xdef',
    sui_ns_name: 'diana.sui',
    rating: 3,
    title: 'Good but needs more features',
    review_text: 'SuiSwap is decent for basic trading, but it lacks advanced features like limit orders and portfolio tracking. The core functionality works well though.',
    pros: ['Reliable', 'Simple to use'],
    cons: ['Missing advanced features', 'Limited analytics'],
    media_urls: [],
    helpful_count: 6,
    not_helpful_count: 3,
    has_developer_response: false,
    created_at: Date.now() - 86400000 * 7,
    updated_at: Date.now() - 86400000 * 7,
  },
];

interface ReviewListProps {
  dappId: string;
}

export function ReviewList({ dappId }: ReviewListProps) {
  const [reviews] = useState<Review[]>(mockReviews); // In real app, fetch based on dappId

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No reviews yet. Be the first to leave a review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review) => (
        <div key={review.id} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30 shadow-lg">
          {/* Review Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {review.sui_ns_name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{review.sui_ns_name}</span>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <div className="text-sm text-gray-300 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {formatDate(review.created_at)}
                </div>
              </div>
            </div>
          </div>

          {/* Review Content */}
          <div className="mb-4">
            <h4 className="font-medium text-white mb-2">{review.title}</h4>
            <p className="text-gray-200 leading-relaxed">{review.review_text}</p>
          </div>

          {/* Pros and Cons */}
          {(review.pros.length > 0 || review.cons.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {review.pros.length > 0 && (
                <div>
                  <h5 className="font-medium text-green-400 mb-2">Pros</h5>
                  <ul className="space-y-1">
                    {review.pros.map((pro, index) => (
                      <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-green-400 mt-1">•</span>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {review.cons.length > 0 && (
                <div>
                  <h5 className="font-medium text-red-400 mb-2">Cons</h5>
                  <ul className="space-y-1">
                    {review.cons.map((con, index) => (
                      <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                        <span className="text-red-400 mt-1">•</span>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Review Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/20">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
                <ThumbsUp className="w-4 h-4" />
                <span>Helpful ({review.helpful_count})</span>
              </button>
              <button className="flex items-center gap-1 text-sm text-gray-300 hover:text-white transition-colors">
                <ThumbsDown className="w-4 h-4" />
                <span>Not helpful ({review.not_helpful_count})</span>
              </button>
            </div>
            {review.has_developer_response && (
              <div className="text-sm text-blue-400 font-medium">
                Developer responded
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Load More Button */}
      {reviews.length >= 10 && (
        <div className="text-center">
          <button className="px-6 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors border border-white/20">
            Load More Reviews
          </button>
        </div>
      )}
    </div>
  );
}