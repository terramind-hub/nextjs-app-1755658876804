'use client';

import { useEffect } from 'react';
import { X, Play, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useWatchlist } from '@/hooks/useWatchlist';

// Movie type definition based on data shapes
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

interface MovieModalProps {
  movie?: Movie;
  isOpen: boolean;
  onClose: () => void;
  onPlay?: (id: number) => void;
}

export default function MovieModal({ 
  movie = {
    id: 0,
    title: '',
    description: '',
    imageUrl: '',
    videoUrl: '',
    genre: '',
    year: 0,
    rating: 0
  }, 
  isOpen, 
  onClose, 
  onPlay = () => {} 
}: MovieModalProps) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  
  // Safe check for watchlist inclusion
  const isInWatchlist = watchlist?.some(item => item?.id === movie?.id) ?? false;

  // Handle escape key press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle watchlist toggle
  const handleWatchlistToggle = () => {
    if (!movie?.id) return;
    
    if (isInWatchlist) {
      removeFromWatchlist?.(movie.id);
    } else {
      addToWatchlist?.(movie);
    }
  };

  // Handle play button click
  const handlePlay = () => {
    if (movie?.id) {
      onPlay(movie.id);
    }
  };

  if (!isOpen) return null;

  // Safe formatting helpers
  const formatRating = (rating: number | undefined): string => {
    const safeRating = Number.isFinite(rating) ? rating : 0;
    return `${safeRating.toFixed(1)}/10`;
  };

  const formatYear = (year: number | undefined): string => {
    const safeYear = Number.isFinite(year) && year > 0 ? year : new Date().getFullYear();
    return safeYear.toString();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-900 rounded-lg shadow-2xl">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Hero image */}
        <div className="relative h-64 md:h-80 overflow-hidden rounded-t-lg">
          {movie?.imageUrl ? (
            <img
              src={movie.imageUrl}
              alt={movie.title || 'Movie poster'}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
              <span className="text-zinc-400">No image available</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Title and metadata */}
          <div className="mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {movie?.title || 'Untitled'}
            </h2>
            <div className="flex items-center gap-4 text-sm text-zinc-300">
              <span>{formatYear(movie?.year)}</span>
              <span>•</span>
              <span>{movie?.genre || 'Unknown Genre'}</span>
              <span>•</span>
              <span className="text-yellow-400">★ {formatRating(movie?.rating)}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 mb-6">
            <Button
              onClick={handlePlay}
              className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 px-6 py-3 text-lg font-semibold"
            >
              <Play className="w-5 h-5 fill-current" />
              Play
            </Button>
            
            <Button
              onClick={handleWatchlistToggle}
              variant="outline"
              className="flex items-center gap-2 border-zinc-600 text-white hover:bg-zinc-800 px-6 py-3"
            >
              {isInWatchlist ? (
                <>
                  <Check className="w-5 h-5" />
                  In Watchlist
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  Add to Watchlist
                </>
              )}
            </Button>
          </div>

          {/* Description */}
          <div className="text-zinc-300 leading-relaxed">
            <p>{movie?.description || 'No description available.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}