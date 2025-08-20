'use client';

import { useState } from 'react';
import { Play, Plus, Check, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MovieModal from '@/components/MovieModal';
import { useWatchlist } from '@/hooks/useWatchlist';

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

interface MovieCardProps {
  movie?: Movie;
  onPlay?: (id: number) => void;
}

export default function MovieCard({ movie, onPlay = () => {} }: MovieCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  // Null safety: provide safe defaults for missing movie data
  const safeMovie: Movie = movie || {
    id: 0,
    title: 'Unknown Title',
    description: 'No description available',
    imageUrl: '',
    videoUrl: '',
    genre: 'Unknown',
    year: 2024,
    rating: 0
  };

  const isWatchlisted = isInWatchlist(safeMovie.id);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlay(safeMovie.id);
  };

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isWatchlisted) {
      removeFromWatchlist(safeMovie.id);
    } else {
      addToWatchlist(safeMovie);
    }
  };

  const handleInfoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setModalOpen(true);
  };

  const handleCardClick = () => {
    setModalOpen(true);
  };

  return (
    <>
      <div
        className="relative group cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleCardClick}
      >
        {/* Movie Image */}
        <div className="relative aspect-video bg-gray-800 rounded-md overflow-hidden">
          {safeMovie.imageUrl ? (
            <img
              src={safeMovie.imageUrl}
              alt={safeMovie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No Image</span>
            </div>
          )}
          
          {/* Hover Overlay */}
          {isHovered && (
            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="bg-white text-black hover:bg-gray-200"
                  onClick={handlePlayClick}
                >
                  <Play className="w-4 h-4 mr-1" />
                  Play
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black"
                  onClick={handleWatchlistClick}
                >
                  {isWatchlisted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black"
                  onClick={handleInfoClick}
                >
                  <Info className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Movie Info */}
        <div className="mt-2 px-1">
          <h3 className="text-white text-sm font-medium truncate">
            {safeMovie.title}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-400 text-xs">{safeMovie.year}</span>
            <span className="text-gray-400 text-xs">•</span>
            <span className="text-gray-400 text-xs">{safeMovie.genre}</span>
            <span className="text-gray-400 text-xs">•</span>
            <span className="text-yellow-400 text-xs">
              ★ {safeMovie.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Expanded Info on Hover */}
        {isHovered && (
          <div className="absolute top-full left-0 right-0 bg-gray-900 border border-gray-700 rounded-b-md p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <p className="text-gray-300 text-xs line-clamp-3">
              {safeMovie.description}
            </p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-green-400 text-xs font-medium">
                {Math.round(safeMovie.rating * 10)}% Match
              </span>
              <span className="text-gray-400 text-xs">
                {safeMovie.genre}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Movie Modal */}
      <MovieModal
        movie={safeMovie}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onPlay={onPlay}
      />
    </>
  );
}