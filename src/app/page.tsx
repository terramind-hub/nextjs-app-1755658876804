import HeroBanner from '@/components/HeroBanner';
import ContentRow from '@/components/ContentRow';
import { featuredMovies, trendingMovies, popularMovies, newReleases } from '@/lib/data';

export default function HomePage() {
  // Ensure all data arrays have safe defaults
  const safeFeatureMovies = (featuredMovies ?? []);
  const safeTrendingMovies = (trendingMovies ?? []);
  const safePopularMovies = (popularMovies ?? []);
  const safeNewReleases = (newReleases ?? []);

  // Get featured content (first movie from featured array)
  const featuredContent = safeFeatureMovies.length > 0 ? safeFeatureMovies[0] : null;

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Banner Section */}
      {featuredContent && (
        <HeroBanner featuredContent={featuredContent} />
      )}

      {/* Content Rows */}
      <div className="relative z-10 -mt-32 space-y-8 pb-16">
        {/* Trending Now */}
        {safeTrendingMovies.length > 0 && (
          <ContentRow 
            title="Trending Now" 
            content={safeTrendingMovies} 
          />
        )}

        {/* Popular Movies */}
        {safePopularMovies.length > 0 && (
          <ContentRow 
            title="Popular Movies" 
            content={safePopularMovies} 
          />
        )}

        {/* New Releases */}
        {safeNewReleases.length > 0 && (
          <ContentRow 
            title="New Releases" 
            content={safeNewReleases} 
          />
        )}

        {/* Fallback when no content is available */}
        {safeFeatureMovies.length === 0 && 
         safeTrendingMovies.length === 0 && 
         safePopularMovies.length === 0 && 
         safeNewReleases.length === 0 && (
          <div className="flex items-center justify-center min-h-[400px] text-white">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">No Content Available</h2>
              <p className="text-gray-400">Check back later for new movies and shows.</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}