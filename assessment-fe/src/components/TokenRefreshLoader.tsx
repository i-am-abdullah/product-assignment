'use client';

import { useEffect, useState } from 'react';
import { setTokenRefreshLoadingCallback } from '@/lib/api-client';

/**
 * Global loading overlay for token refresh
 * Displays a subtle loading indicator when tokens are being refreshed
 */
export default function TokenRefreshLoader() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // Register the callback with api-client
    setTokenRefreshLoadingCallback((loading: boolean) => {
      setIsRefreshing(loading);
    });

    // Cleanup on unmount
    return () => {
      setTokenRefreshLoadingCallback(() => {});
    };
  }, []);

  // Don't render anything if not refreshing
  if (!isRefreshing) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-sm"
      style={{ pointerEvents: 'none' }}
    >
      <div className="bg-white rounded-lg shadow-xl p-6 flex flex-col items-center gap-3">
        {/* Spinner */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        
        {/* Text */}
        <p className="text-sm text-gray-600 font-medium">
          Refreshing session...
        </p>
      </div>
    </div>
  );
}

