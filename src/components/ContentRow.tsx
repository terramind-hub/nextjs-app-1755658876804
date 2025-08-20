'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import MovieCard from '@/components/MovieCard';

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

interface ContentRowProps {
  title: string;
  content: Movie[];
}

export default function ContentRow({ title = '', content = [] }: ContentRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -400,
        behavior: 'smooth'
      });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 400,
        behavior: 'smooth'
      });
    }
  };

  const handlePlay = (id: number) => {
    router.push(`/watch/${id}`);
  };

  // Handle empty content
  if (!content || content.length === 0) {
    return (
      <div className="mb-8">
        <h2 className="text-white text-xl font-semibold mb-4 px-4 md:px-12">
          {title}
        </h2>
        <div className="px-4 md:px-12">
          <p className="text-gray-400 text-center py-8">No content available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8 group">
      <h2 className="text-white text-xl font-semibold mb-4 px-4 md:px-12">
        {title}
      </h2>
      
      <div className="relative">
        {/* Left scroll button */}
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Content container */}
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {content.map((movie) => (
            <div key={movie.id} className="flex-shrink-0">
              <MovieCard
                movie={movie}
                onPlay={handlePlay}
              />
            </div>
          ))}
        </div>

        {/* Right scroll button */}
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}