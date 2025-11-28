'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Star, Users, TrendingUp, Calendar, Shield, Globe } from 'lucide-react';
import { ConnectButton } from '@mysten/dapp-kit';
import { RatingDisplay } from '@/components/RatingDisplay';
import { ReviewList } from '@/components/ReviewList';
import { SparklesCore } from '@/components/ui/sparkles';

// Mock data - will be replaced with real data fetching
const mockDapp = {
  id: '0x1',
  name: 'SuiSwap',
  tagline: 'Decentralized exchange on Sui',
  description: 'SuiSwap is the leading decentralized exchange built exclusively on the Sui blockchain. Trade tokens seamlessly with low fees, fast transactions, and deep liquidity pools. Features include automated market making, yield farming, and staking rewards.',
  developer: '0x123',
  developer_name: 'SuiSwap Team',
  website_url: 'https://suiswap.com',
  app_url: 'https://app.suiswap.com',
  logo_url: '/placeholder-logo.png',
  banner_url: '/placeholder-banner.png',
  screenshot_urls: ['/placeholder-screenshot1.png', '/placeholder-screenshot2.png'],
  twitter: '@suiswap',
  discord: 'https://discord.gg/suiswap',
  telegram: '@suiswap',
  github: 'https://github.com/suiswap',
  docs_url: 'https://docs.suiswap.com',
  category: 0, // defi
  tags: ['DEX', 'AMM', 'DeFi', 'Yield Farming'],
  total_ratings: 150,
  rating_sum: 675, // average ~4.5
  total_reviews: 45,
  rating_distribution: { '1': 5, '2': 10, '3': 20, '4': 50, '5': 65 },
  monthly_active_users: 5000,
  total_value_locked: 1000000,
  created_at: Date.now() - 86400000 * 30, // 30 days ago
  updated_at: Date.now(),
  launch_date: Date.now() - 86400000 * 60,
  is_verified: true,
  is_sui_native: true,
  audit_url: 'https://audit.suiswap.com',
};

export default function DAppDetailPage() {
  const params = useParams();
  const dappId = params.id as string;

  // In a real app, fetch dApp data based on dappId
  const dapp = mockDapp; // For now, use mock data

  const averageRating = dapp.total_ratings > 0 ? dapp.rating_sum / dapp.total_ratings : 0;
  const displayRating = Math.round(averageRating * 10) / 10;

  const categoryLabels = {
    0: 'DeFi',
    1: 'NFT',
    2: 'Gaming',
    3: 'Social DAO',
    4: 'Dev Tools',
    5: 'Bridge',
    6: 'Analytics',
    7: 'Other',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-5 h-5" />
              Back to Directory
            </Link>
            <div className="flex items-center gap-4">
              <Link
                href="/settings"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Settings
              </Link>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Banner */}
        <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg overflow-hidden mb-8">
          {dapp.banner_url && (
            <Image
              src={dapp.banner_url}
              alt={`${dapp.name} banner`}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-black bg-opacity-30" />
          <div className="absolute bottom-6 left-6 text-white">
            <div className="flex items-center gap-4 mb-2">
              <div className="relative w-16 h-16 rounded-lg bg-white p-2">
                {dapp.logo_url ? (
                  <Image
                    src={dapp.logo_url}
                    alt={`${dapp.name} logo`}
                    fill
                    className="object-cover rounded"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center text-gray-500 text-lg font-bold">
                    {dapp.name.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{dapp.name}</h1>
                <p className="text-xl opacity-90">{dapp.tagline}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium">
                {categoryLabels[dapp.category as keyof typeof categoryLabels]}
              </span>
              {dapp.is_verified && (
                <span className="flex items-center gap-1 px-3 py-1 bg-green-500 bg-opacity-20 rounded-full text-sm font-medium">
                  <Shield className="w-4 h-4" />
                  Verified
                </span>
              )}
              {dapp.is_sui_native && (
                <span className="px-3 py-1 bg-blue-500 bg-opacity-20 rounded-full text-sm font-medium">
                  Sui Native
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-200">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed">{dapp.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {dapp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Screenshots */}
            {dapp.screenshot_urls.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-2xl font-bold mb-4">Screenshots</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dapp.screenshot_urls.map((screenshot, index) => (
                    <div key={index} className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={screenshot}
                        alt={`Screenshot ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="relative">
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={800}
                className="absolute inset-0 w-full h-full"
                particleColor="#FFFFFF"
              />
              <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
              <div className="relative z-10 bg-black/80 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
                <h2 className="text-2xl font-bold mb-6 text-white">Community Reviews</h2>
                <ReviewList dappId={dappId} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rating Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Rating Summary</h3>
              <RatingDisplay
                averageRating={displayRating}
                totalRatings={dapp.total_ratings}
                distribution={dapp.rating_distribution}
              />
            </div>

            {/* Stats */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Statistics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>Monthly Users</span>
                  </div>
                  <span className="font-medium">{dapp.monthly_active_users.toLocaleString()}</span>
                </div>
                {dapp.total_value_locked > 0 && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>TVL</span>
                    </div>
                    <span className="font-medium">${dapp.total_value_locked.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Launched</span>
                  </div>
                  <span className="font-medium">
                    {new Date(dapp.launch_date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Links</h3>
              <div className="space-y-3">
                <a
                  href={dapp.app_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                >
                  <Globe className="w-4 h-4" />
                  <span>Open dApp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={dapp.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                >
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {dapp.docs_url && (
                  <a
                    href={dapp.docs_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Documentation</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {dapp.github && (
                  <a
                    href={dapp.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Developer Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Developer</h3>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium">
                    {dapp.developer_name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{dapp.developer_name}</p>
                  <p className="text-sm text-gray-500">{dapp.developer}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}