import dbConnect from '@/lib/mongodb';
import Show, { IShow } from '@/models/Show';
import MovieCard from '@/components/MovieCard';
import { Tv } from 'lucide-react';

async function getShows() {
  await dbConnect();
  const shows = await Show.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(shows)) as IShow[];
}

export default async function ShowsPage() {
  const shows = await getShows();

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-white pt-24'>
      <div className='flex items-center gap-3 mb-10'>
        <Tv className='w-8 h-8 text-purple-500' />
        <h1 className='text-3xl font-bold text-white'>TV Shows</h1>
      </div>

      {shows.length === 0 ? (
        <div className='text-center py-20 bg-zinc-900/50 rounded-2xl border border-white/5'>
          <p className='text-gray-400 text-lg'>No shows found.</p>
        </div>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8'>
          {shows.map((show, index) => (
            <MovieCard key={(show as any)._id} movie={show} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
