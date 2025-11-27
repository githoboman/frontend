// Types based on the Sui dApp Directory contract

export type Category =
  | 'defi'
  | 'nft'
  | 'gaming'
  | 'social_dao'
  | 'dev_tools'
  | 'bridge'
  | 'analytics'
  | 'other';

export const CATEGORY_NAMES: Record<number, Category> = {
  0: 'defi',
  1: 'nft',
  2: 'gaming',
  3: 'social_dao',
  4: 'dev_tools',
  5: 'bridge',
  6: 'analytics',
  7: 'other',
};

export interface SuiDapp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  developer: string;
  developer_name: string;
  website_url: string;
  app_url: string;
  logo_url: string;
  banner_url: string;
  screenshot_urls: string[];
  twitter: string;
  discord: string;
  telegram: string;
  github: string;
  docs_url: string;
  category: number;
  tags: string[];
  total_ratings: number;
  rating_sum: number;
  total_reviews: number;
  rating_distribution: Record<string, number>; // 1-5 stars
  monthly_active_users: number;
  total_value_locked: number;
  created_at: number;
  updated_at: number;
  launch_date: number;
  is_verified: boolean;
  is_sui_native: boolean;
  audit_url: string;
}

export interface Rating {
  id: string;
  dapp_id: string;
  rater: string;
  rating: number;
  created_at: number;
}

export interface Review {
  id: string;
  dapp_id: string;
  reviewer: string;
  sui_ns_name: string;
  rating: number;
  title: string;
  review_text: string;
  pros: string[];
  cons: string[];
  media_urls: string[];
  helpful_count: number;
  not_helpful_count: number;
  has_developer_response: boolean;
  created_at: number;
  updated_at: number;
}

export interface DeveloperResponse {
  id: string;
  review_id: string;
  dapp_id: string;
  developer: string;
  response_text: string;
  created_at: number;
}

export interface DeveloperCap {
  id: string;
  developer: string;
  developer_name: string;
  email: string;
  owned_dapps: string[];
  created_at: number;
}

export interface SuiDappDirectory {
  id: string;
  total_dapps: number;
  total_ratings: number;
  total_reviews: number;
  dapps_by_category: Record<string, string[]>; // category -> dapp ids
}

// Form types
export interface RegisterDappForm {
  name: string;
  tagline: string;
  description: string;
  website_url: string;
  app_url: string;
  logo_url: string;
  banner_url: string;
  screenshot_urls: string[];
  twitter: string;
  discord: string;
  telegram: string;
  github: string;
  docs_url: string;
  category: number;
  tags: string[];
  launch_date: number;
  is_sui_native: boolean;
  audit_url: string;
}

export interface ReviewForm {
  sui_ns_name: string;
  rating: number;
  title: string;
  review_text: string;
  pros: string[];
  cons: string[];
  media_urls: string[];
}