import dbConnect from '@/lib/mongodb';
import Movie, { IMovie } from '@/models/Movie';
import MovieCard from '@/components/MovieCard';
import { Film } from 'lucide-react';

async function getMovies() {
  await dbConnect();
  const movies = await Movie.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(movies)) as IMovie[];
}

export default async function Home() {
  const movies = await getMovies();

  return (
    <div className='min-h-screen bg-black text-white'>
      {/* Hero Section */}
      <section className='relative h-[60vh] flex items-center justify-center overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-b from-indigo-900/20 to-black z-0' />
        <div className='relative z-10 text-center px-4 max-w-4xl mx-auto'>
          <MotionH1 className='text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mb-6 tracking-tight'>
            Discover Cinematic Wonders
          </MotionH1>
          <p className='text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed'>
            Explore a curated collection of masterpieces. From timeless classics
            to modern blockbusters.
          </p>
        </div>
      </section>

      {/* Movie Grid */}
      <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16'>
        <div className='flex items-center gap-3 mb-10'>
          <Film className='w-6 h-6 text-indigo-500' />
          <h2 className='text-2xl font-bold text-white'>Trending Now</h2>
        </div>

        {movies.length === 0 ? (
          <div className='text-center py-20 bg-zinc-900/50 rounded-2xl border border-white/5'>
            <p className='text-gray-400 text-lg'>
              No movies found. Try seeding the database!
            </p>
            <p className='text-sm text-gray-500 mt-2'>
              vist /api/seed to load sample data
            </p>
          </div>
        ) : (
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8'>
            {movies.map((movie, index) => (
              <MovieCard key={(movie as any)._id} movie={movie} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Simple workaround for server component motion element,
// usually we'd make a client component for the Hero text to animate it.
function MotionH1({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h1 className={className}>{children}</h1>;
}
