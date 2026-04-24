/**
 * Mixpanel Configuration
 * 
 * Add your Mixpanel project token here.
 * You can find your token in Mixpanel Dashboard > Project Settings > Project Info
 * 
 * IMPORTANT: For production, use environment variables instead of hardcoding
 */

export const MIXPANEL_CONFIG = {
  // Mixpanel project token
  // Get from: Mixpanel Dashboard > Project Settings > Project Info
  token: process.env.EXPO_PUBLIC_MIXPANEL_TOKEN || '14d03eb07e96df47b7015b11c6c15c88',
  
  // Enable debug mode in development
  debug: __DEV__,
  
  // Track automatic events (screen views, app opens, etc.)
  trackAutomaticEvents: true,
};

