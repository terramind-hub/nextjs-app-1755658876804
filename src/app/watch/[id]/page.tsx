import { notFound } from 'next/navigation';
import VideoPlayer from '@/components/VideoPlayer';
import { allMovies } from '@/lib/data';

interface WatchPageProps {
  params: {
    id: string;
  };
}

export default function WatchPage({ params }: WatchPageProps) {
  const movieId = parseInt(params.id, 10);
  
  // Find the movie by ID
  const movie = allMovies.find(m => m.id === movieId);
  
  // If movie not found, show 404
  if (!movie) {
    notFound();
  }
  
  return (
    <div className="min-h-screen bg-black">
      <VideoPlayer movie={movie} />
    </div>
  );
}