'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play, Plus, Check, Info } from 'lucide-react';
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

interface HeroBannerProps {
  featuredContent: Movie;
}

export default function HeroBanner({ featuredContent }: HeroBannerProps) {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  
  // Safe defaults for featuredContent
  const movie = {
    id: featuredContent?.id || 0,
    title: featuredContent?.title || 'Featured Content',
    description: featuredContent?.description || 'Discover amazing content on our platform.',
    imageUrl: featuredContent?.imageUrl || '/placeholder-hero.jpg',
    videoUrl: featuredContent?.videoUrl || '',
    genre: featuredContent?.genre || 'Entertainment',
    year: featuredContent?.year || new Date().getFullYear(),
    rating: featuredContent?.rating || 0
  };

  const isInList = isInWatchlist(movie.id);

  const handleWatchlistToggle = () => {
    if (isInList) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  // Truncate description for display
  const truncatedDescription = movie.description.length > 200 
    ? movie.description.substring(0, 200) + '...' 
    : movie.description;

  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${movie.imageUrl})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl space-y-6">
            {/* Title */}
            <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              {movie.title}
            </h1>

            {/* Metadata */}
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <span className="rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">
                {movie.rating.toFixed(1)}
              </span>
              <span>{movie.year}</span>
              <span>{movie.genre}</span>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-200 leading-relaxed">
              {truncatedDescription}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-4 sm:space-y-0">
              {/* Play Button */}
              <Link href={`/watch/${movie.id}`}>
                <Button 
                  size="lg" 
                  className="w-full bg-white text-black hover:bg-gray-200 sm:w-auto"
                >
                  <Play className="mr-2 h-5 w-5 fill-current" />
                  Play
                </Button>
              </Link>

              {/* Watchlist Button */}
              <Button
                size="lg"
                variant="secondary"
                onClick={handleWatchlistToggle}
                className="w-full bg-gray-600/80 text-white hover:bg-gray-500/80 sm:w-auto"
              >
                {isInList ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    In Watchlist
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-5 w-5" />
                    Add to Watchlist
                  </>
                )}
              </Button>

              {/* More Info Button */}
              <Button
                size="lg"
                variant="outline"
                className="w-full border-gray-400 bg-transparent text-white hover:bg-gray-800/50 sm:w-auto"
              >
                <Info className="mr-2 h-5 w-5" />
                More Info
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}