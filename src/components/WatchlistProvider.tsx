'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// DATA_SHAPES_USED: Movie { id: number, title: string, description: string, imageUrl: string, videoUrl: string, genre: string, year: number, rating: number } from '@/lib/data'

interface Movie {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  genre: string;
  year: number;
  rating: number;
}

interface WatchlistContextType {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (id: number) => void;
  isInWatchlist: (id: number) => boolean;
}

// Create context with safe defaults
const WatchlistContext = createContext<WatchlistContextType>({
  watchlist: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
  isInWatchlist: () => false,
});

interface WatchlistProviderProps {
  children: React.ReactNode;
}

function WatchlistProvider({ children }: WatchlistProviderProps) {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load watchlist from localStorage on mount
  useEffect(() => {
    try {
      const savedWatchlist = localStorage.getItem('netflix-watchlist');
      if (savedWatchlist) {
        const parsed = JSON.parse(savedWatchlist);
        if (Array.isArray(parsed)) {
          setWatchlist(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load watchlist from localStorage:', error);
    }
    setIsHydrated(true);
  }, []);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      try {
        localStorage.setItem('netflix-watchlist', JSON.stringify(watchlist));
      } catch (error) {
        console.error('Failed to save watchlist to localStorage:', error);
      }
    }
  }, [watchlist, isHydrated]);

  const addToWatchlist = (movie: Movie) => {
    if (!movie || typeof movie.id !== 'number') return;
    
    setWatchlist(prev => {
      // Check if movie is already in watchlist
      if (prev.some(item => item.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  const removeFromWatchlist = (id: number) => {
    if (typeof id !== 'number') return;
    
    setWatchlist(prev => prev.filter(movie => movie.id !== id));
  };

  const isInWatchlist = (id: number) => {
    if (typeof id !== 'number') return false;
    return watchlist.some(movie => movie.id === id);
  };

  const contextValue: WatchlistContextType = {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };

  return (
    <WatchlistContext.Provider value={contextValue}>
      {children}
    </WatchlistContext.Provider>
  );
}

// Custom hook to use the watchlist context
export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (!context) {
    // Return safe defaults if context is not available
    return {
      watchlist: [],
      addToWatchlist: () => {},
      removeFromWatchlist: () => {},
      isInWatchlist: () => false,
    };
  }
  return context;
}

export { WatchlistContext };
export default WatchlistProvider;