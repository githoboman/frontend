'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ConnectButton } from '@mysten/dapp-kit';
import { SearchBar } from '@/components/SearchBar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { DAppGrid } from '@/components/DAppGrid';
import { BackgroundLines } from '@/components/ui/background-lines';
import { Category } from '@/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'popular'>('rating');

  return (
    <div className="min-h-screen bg-black">
      <BackgroundLines className="min-h-screen">
        {/* Header */}
        <header className="relative z-20 bg-black/80 backdrop-blur-sm shadow-sm border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-white">Sui dApp Directory</h1>
              </div>
              <div className="flex items-center gap-4">
                <Link
                  href="/settings"
                  className="px-4 py-2 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors border border-white/20"
                >
                  Settings
                </Link>
                <ConnectButton />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Discover Sui dApps
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore the best decentralized applications built on the Sui blockchain.
              Rate, review, and find your next favorite dApp.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4 bg-black/60 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search dApps..."
            />

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm font-medium text-gray-300">
                  Sort by:
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="rounded-md border border-gray-600 px-3 py-1.5 text-sm bg-black text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>
          </div>

          {/* dApp Grid */}
          <DAppGrid
            searchQuery={searchQuery}
            category={selectedCategory}
            sortBy={sortBy}
          />
        </main>
      </BackgroundLines>
    </div>
  );
}
