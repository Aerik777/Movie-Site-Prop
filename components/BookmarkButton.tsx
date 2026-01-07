'use client';

import { Heart, Check } from 'lucide-react';
import { useMyList } from '@/hooks/useMyList';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface BookmarkButtonProps {
  id: string;
  title: string;
  poster: string;
  type: 'movie' | 'show';
  className?: string;
}

export default function BookmarkButton({
  id,
  title,
  poster,
  type,
  className = '',
}: BookmarkButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const { isInList, toggleMyList } = useMyList();
  const isBookmarked = isInList(id);

  const handleBookmark = async () => {
    if (!session) {
      router.push('/login');
      return;
    }

    await toggleMyList({
      id,
      title,
      poster,
      type,
    });
  };

  return (
    <button
      onClick={handleBookmark}
      className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all backdrop-blur-md ${
        isBookmarked
          ? 'bg-green-600/20 text-green-400 hover:bg-green-600/30'
          : 'bg-white/10 text-white hover:bg-white/20'
      } ${className}`}
    >
      {isBookmarked ? (
        <>
          <Check className='w-5 h-5' />
          Added to List
        </>
      ) : (
        <>
          <Heart className='w-5 h-5' />+ My List
        </>
      )}
    </button>
  );
}
