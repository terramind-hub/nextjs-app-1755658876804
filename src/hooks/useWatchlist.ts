import { useContext } from 'react';
import { WatchlistContext } from '@/components/WatchlistProvider';

/**
 * Hook for accessing watchlist context
 * Provides access to watchlist state and actions
 * 
 * DATA_SHAPES_USED:
 * - Movie { id: number, title: string, description: string, imageUrl: string, videoUrl: string, genre: string, year: number, rating: number } from '@/lib/data'
 */
export function useWatchlist() {
  const context = useContext(WatchlistContext);
  
  // Guard against missing context provider
  if (context === undefined) {
    // Return safe defaults when context is unavailable
    return {
      watchlist: [],
      addToWatchlist: () => {},
      removeFromWatchlist: () => {},
      isInWatchlist: () => false,
      clearWatchlist: () => {}
    };
  }
  
  return context;
}