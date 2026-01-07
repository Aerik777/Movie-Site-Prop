import dbConnect from '@/lib/mongodb';
import Movie, { IMovie } from '@/models/Movie';
import MovieCard from '@/components/MovieCard';
import { Search as SearchIcon } from 'lucide-react';
import { redirect } from 'next/navigation';
import Show, { IShow } from '@/models/Show';

async function searchMovies(query: string) {
  await dbConnect();
  if (!query) return [];

  const regex = new RegExp(query, 'i');

  const movies = await Movie.find({
    $or: [
      { title: { $regex: regex } },
      { description: { $regex: regex } },
      { genre: { $regex: regex } },
    ],
  })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(movies)) as IMovie[];
}

async function searchShows(query: string) {
  await dbConnect();
  if (!query) return [];

  const regex = new RegExp(query, 'i');

  const shows = await Show.find({
    $or: [
      { title: { $regex: regex } },
      { description: { $regex: regex } },
      { genre: { $regex: regex } },
    ],
  })
    .sort({ createdAt: -1 })
    .lean();

  return JSON.parse(JSON.stringify(shows)) as IShow[];
}

interface SearchParams {
  q?: string;
}

export default async function SearchPage({
  params,
}: {
  params: Promise<SearchParams>;
}) {
  const { q } = await params;
  const query = q;
  // If no query, we might want to just show empty state or redirect,
  // but let's show an empty state to allow user to type in a search box if we add one here.
  const movies = query ? await searchMovies(query) : [];
  const shows = query ? await searchShows(query) : [];  

  return (
    <div className='min-h-screen bg-black text-white pt-24 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='flex items-center gap-4 mb-8'>
          <SearchIcon className='w-8 h-8 text-indigo-500' />
          <h1 className='text-3xl font-bold'>
            {query ? `Search Results for "${query}"` : 'Search Movies'}
          </h1>
        </div>

        {!query ? (
          <div className='text-center py-20 text-gray-500'>
            <p>Type something in the search bar to find movies.</p>
          </div>
        ) : movies.length === 0 && shows.length === 0 ? (
          <div className='text-center py-20 text-gray-500'>
            <p>No movies found matching "{query}".</p>
          </div>
        ) : (
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8'>
            {movies.map((movie, index) => (
              <MovieCard key={(movie as any)._id} movie={movie} index={index} />
            ))}
            {shows.map((show, index) => (
              <MovieCard key={(show as any)._id} movie={show} index={index} />
            ))} 
          </div>
        )}
      </div>
    </div>
  );
}
