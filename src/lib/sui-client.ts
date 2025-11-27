import { SuiClient, getFullnodeUrl } from '@mysten/sui.js/client';

// Create Sui client for testnet
export const suiClient = new SuiClient({
  url: getFullnodeUrl('testnet'),
});

// Contract package ID (to be updated after deployment)
export const PACKAGE_ID = '0x...'; // Replace with actual package ID

// Directory object ID (to be updated after deployment)
export const DIRECTORY_ID = '0x...'; // Replace with actual object ID

// Contract module and function names
export const MODULE_NAME = 'sui_dapp_directory';

// Function names
export const FUNCTIONS = {
  register_developer: 'register_developer',
  register_sui_dapp: 'register_sui_dapp',
  update_dapp_details: 'update_dapp_details',
  update_social_links: 'update_social_links',
  submit_rating: 'submit_rating',
  submit_review: 'submit_review',
  respond_to_review: 'respond_to_review',
} as const;

// Event types
export const EVENTS = {
  dapp_registered: `${PACKAGE_ID}::${MODULE_NAME}::DappRegistered`,
  rating_submitted: `${PACKAGE_ID}::${MODULE_NAME}::RatingSubmitted`,
  review_submitted: `${PACKAGE_ID}::${MODULE_NAME}::ReviewSubmitted`,
  developer_response_added: `${PACKAGE_ID}::${MODULE_NAME}::DeveloperResponseAdded`,
  dapp_updated: `${PACKAGE_ID}::${MODULE_NAME}::DappUpdated`,
} as const;