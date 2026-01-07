'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MovieCard from '@/components/MovieCard';
import { useMyList } from '@/hooks/useMyList';

export default function MyListPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { myList, loading } = useMyList();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (status === 'loading' || loading) {
    return (
      <div className='min-h-screen pt-24 px-4 flex justify-center text-white'>
        <p>Loading...</p>
      </div>
    );
  }

  if (!session) {
    return null; // Will redirect
  }

  return (
    <div className='min-h-screen pt-24 px-4'>
      <div className='max-w-7xl mx-auto'>
        <h1 className='text-3xl font-bold text-white mb-8'>My List</h1>

        {myList.length === 0 ? (
          <div className='text-center text-gray-400 mt-20'>
            <p className='text-xl'>Your list is empty.</p>
            <p className='mt-2'>
              Start adding movies and shows to your favorites!
            </p>
          </div>
        ) : (
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
            {myList.map((item, index) => (
              <MovieCard
                key={item.id}
                movie={{ ...item, genre: [] } as any} // Pass partial data, MovieCard handles it. Genre might be empty but title/poster/id are there.
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
