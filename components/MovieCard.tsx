'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, Calendar, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { IMovie } from '@/models/Movie';
import { IShow } from '@/models/Show';
import { useMyList } from '@/hooks/useMyList';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface MovieCardProps {
  movie: IMovie | IShow;
  index: number;
}

export default function MovieCard({ movie, index }: MovieCardProps) {
  // Mongoose documents usually have _id
  const movieId = (movie as any)._id;
  const { data: session } = useSession();
  const router = useRouter();
  const { isInList, toggleMyList } = useMyList();

  const isShow = 'seasons' in movie;
  const href = isShow ? `/show/${movieId}` : `/movie/${movieId}`;
  const isBookmarked = isInList(movieId);

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!session) {
      router.push('/login');
      return;
    }

    await toggleMyList({
      id: movieId,
      title: movie.title,
      poster: movie.poster,
      type: isShow ? 'show' : 'movie',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className='group relative'
    >
      <Link href={href}>
        <div className='relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-800 shadow-xl ring-1 ring-white/10 transition-all duration-300 group-hover:shadow-2xl group-hover:ring-indigo-500/50'>
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className='object-cover transition-transform duration-500 group-hover:scale-110'
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity' />

          <div className='absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity'>
            <button
              onClick={handleBookmark}
              className='p-2 bg-black/50 hover:bg-black/70 rounded-full backdrop-blur-sm transition-colors'
            >
              <Heart
                className={`w-5 h-5 ${
                  isBookmarked ? 'fill-red-500 text-red-500' : 'text-white'
                }`}
              />
            </button>
          </div>

          <div className='absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform'>
            <h3 className='text-white font-bold text-lg truncate mb-1'>
              {movie.title}
            </h3>
            <div className='flex items-center justify-between text-sm text-gray-300'>
              <div className='flex items-center gap-1 text-yellow-400'>
                <Star className='w-4 h-4 fill-current' />
                <span>{movie.rating}</span>
              </div>
              <div className='flex items-center gap-1'>
                <Calendar className='w-4 h-4' />
                <span>{movie.year}</span>
              </div>
            </div>
            <div className='mt-2 flex flex-wrap gap-1 opacity-0 group-hover:opacity-100 transition-opacity delay-100'>
              {movie.genre.slice(0, 2).map((g) => (
                <span
                  key={g}
                  className='text-[10px] uppercase tracking-wider px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white'
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
