import dbConnect from '@/lib/mongodb';
import Movie, { IMovie } from '@/models/Movie';
import MovieCard from '@/components/MovieCard';
import { Film } from 'lucide-react';

async function getMovies() {
  await dbConnect();
  const movies = await Movie.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(movies)) as IMovie[];
}

export default async function MoviesPage() {
  const movies = await getMovies();

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-white pt-24'>
      <div className='flex items-center gap-3 mb-10'>
        <Film className='w-8 h-8 text-indigo-500' />
        <h1 className='text-3xl font-bold text-white'>All Movies</h1>
      </div>

      {movies.length === 0 ? (
        <div className='text-center py-20 bg-zinc-900/50 rounded-2xl border border-white/5'>
          <p className='text-gray-400 text-lg'>No movies found.</p>
        </div>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8'>
          {movies.map((movie, index) => (
            <MovieCard key={(movie as any)._id} movie={movie} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
