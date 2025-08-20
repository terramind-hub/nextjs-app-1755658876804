import { Suspense } from 'react';
import SearchResults from '@/components/SearchResults';
import { allMovies } from '@/lib/data';

/**
 * Search page component that displays search results with filtering and sorting
 * Server Component that passes all content to client search component
 */
export default function SearchPage() {
  // Ensure we have a safe fallback for movies data
  const movies = allMovies ?? [];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Search Movies & TV Shows</h1>
        
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="text-gray-400">Loading search results...</div>
          </div>
        }>
          <SearchResults allContent={movies} />
        </Suspense>
      </div>
    </div>
  );
}