'use client';

import { Star } from 'lucide-react';

interface RatingDisplayProps {
  averageRating: number;
  totalRatings: number;
  distribution: Record<string, number>;
}

export function RatingDisplay({ averageRating, totalRatings, distribution }: RatingDisplayProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : i < rating
            ? 'fill-yellow-200 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const getPercentage = (count: number) => {
    return totalRatings > 0 ? (count / totalRatings) * 100 : 0;
  };

  return (
    <div className="space-y-4">
      {/* Average Rating */}
      <div className="flex items-center gap-4">
        <div className="text-4xl font-bold text-gray-900">
          {averageRating.toFixed(1)}
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            {renderStars(averageRating)}
          </div>
          <div className="text-sm text-gray-500">
            Based on {totalRatings} ratings
          </div>
        </div>
      </div>

      {/* Rating Distribution */}
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((stars) => {
          const count = distribution[stars.toString()] || 0;
          const percentage = getPercentage(count);

          return (
            <div key={stars} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-12">
                <span className="text-sm font-medium">{stars}</span>
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="w-8 text-sm text-gray-500 text-right">
                {count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}