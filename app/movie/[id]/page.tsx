import dbConnect from '@/lib/mongodb';
import Movie, { IMovie } from '@/models/Movie';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Star, Calendar, Clock, ArrowLeft, Play } from 'lucide-react';
import { Metadata } from 'next';
import BookmarkButton from '@/components/BookmarkButton';

interface Props {
  params: { id: string };
}

async function getMovie(id: string) {
  await dbConnect();
  try {
    const movie = await Movie.findById(id).lean();
    if (!movie) return null;
    return JSON.parse(JSON.stringify(movie)) as IMovie;
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const movie = await getMovie(id);
  if (!movie) return { title: 'Movie Not Found' };

  return {
    title: `${movie.title} - CineVerse`,
    description: movie.description,
  };
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  const movie = await getMovie(id);
  // Need to await params in Next.js 15+ usually, but 14 is sync mostly for params.
  // However new versions treat params as promise so let's handle that if needed,
  // but standard usage often just takes props.
  // Safety check: if standard create-next-app was used, usually it's fine.

  if (!movie) {
    notFound();
  }

  return (
    <div className='min-h-screen bg-black text-white pb-20'>
      {/* Backdrop / Hero */}
      <div className='relative h-[70vh] w-full'>
        <Image
          src={movie.poster}
          alt={movie.title}
          fill
          className='object-cover opacity-50 blur-sm'
          priority
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent' />

        <div className='absolute top-8 left-4 sm:left-8 z-20'>
          <Link
            href='/'
            className='inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/50 p-2 rounded-full backdrop-blur-md'
          >
            <ArrowLeft className='w-5 h-5' />
            <span className='sr-only'>Back</span>
          </Link>
        </div>

        <div className='absolute bottom-0 left-0 w-full p-4 sm:p-8 md:p-12 z-10 flex flex-col md:flex-row gap-8 items-end'>
          {/* Poster Card */}
          <div className='hidden md:block w-64 aspect-[2/3] relative rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/20 flex-shrink-0'>
            <Image
              src={movie.poster}
              alt={movie.title}
              fill
              className='object-cover'
            />
          </div>

          <div className='flex-1 max-w-4xl space-y-4'>
            <div className='flex flex-wrap items-center gap-3 text-sm font-medium text-indigo-400'>
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className='bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full'
                >
                  {g}
                </span>
              ))}
            </div>

            <h1 className='text-4xl md:text-6xl font-bold text-white tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400'>
              {movie.title}
            </h1>

            <div className='flex items-center gap-6 text-gray-300'>
              <div className='flex items-center gap-2 text-yellow-500'>
                <Star className='w-5 h-5 fill-current' />
                <span className='font-bold text-white text-lg'>
                  {movie.rating}
                </span>
                <span className='text-sm opacity-60'>/ 10</span>
              </div>
              <div className='flex items-center gap-2'>
                <Calendar className='w-4 h-4' />
                <span>{movie.year}</span>
              </div>
              <div className='flex items-center gap-2'>
                <Clock className='w-4 h-4' />
                <span>2h 14m</span>{' '}
                {/* Placeholder, schema doesn't have duration yet */}
              </div>
            </div>

            <p className='text-lg text-gray-300 leading-relaxed max-w-2xl text-shadow-sm'>
              {movie.description}
            </p>

            <div className='pt-4 flex items-center gap-4'>
              <button className='flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors'>
                <Play className='w-5 h-5 fill-current' />
                Watch Now
              </button>
              <BookmarkButton
                id={String(movie._id)}
                title={movie.title}
                poster={movie.poster}
                type='movie'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
