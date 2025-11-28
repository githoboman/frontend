'use client';

import { Category, CATEGORY_NAMES } from '@/types';

interface CategoryFilterProps {
  selectedCategory: Category | null;
  onCategoryChange: (category: Category | null) => void;
}

const categories: { key: Category; label: string }[] = [
  { key: 'defi', label: 'DeFi' },
  { key: 'nft', label: 'NFT' },
  { key: 'gaming', label: 'Gaming' },
  { key: 'social_dao', label: 'Social DAO' },
  { key: 'dev_tools', label: 'Dev Tools' },
  { key: 'bridge', label: 'Bridge' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'other', label: 'Other' },
];

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange(null)}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
          selectedCategory === null
            ? 'bg-blue-100 text-blue-800 border border-blue-200'
            : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
        }`}
      >
        All
      </button>
      {categories.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onCategoryChange(key)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === key
              ? 'bg-blue-100 text-blue-800 border border-blue-200'
              : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}