'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { useSession } from 'next-auth/react';

interface MyListContextType {
  myList: any[];
  loading: boolean;
  isInList: (id: string | number) => boolean;
  toggleMyList: (movie: {
    id: string | number;
    title: string;
    poster: string;
    type: 'movie' | 'show';
  }) => Promise<boolean>;
}

const MyListContext = createContext<MyListContextType | undefined>(undefined);

export function MyListProvider({ children }: { children: ReactNode }) {
  const { data: session } = useSession();
  const [myList, setMyList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session) {
      fetchMyList();
    } else {
      setMyList([]);
    }
  }, [session]);

  const fetchMyList = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/user/mylist');
      if (res.ok) {
        const data = await res.json();
        setMyList(data);
      }
    } catch (error) {
      console.error('Failed to fetch list', error);
    } finally {
      setLoading(false);
    }
  };

  const isInList = (id: string | number) => {
    return myList.some((item) => item.id === String(id));
  };

  const toggleMyList = async (movie: {
    id: string | number;
    title: string;
    poster: string;
    type: 'movie' | 'show';
  }) => {
    if (!session) return false;

    const isAdded = isInList(movie.id);
    const method = isAdded ? 'DELETE' : 'POST';
    const body: any = { id: String(movie.id) };

    if (!isAdded) {
      body.type = movie.type;
      body.title = movie.title;
      body.poster = movie.poster;
    }

    try {
      const res = await fetch('/api/user/mylist', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const data = await res.json();
        setMyList(data.myList || []); // Update local state, handle API change if needed (API returns {message, myList})
        return true;
      }
    } catch (error) {
      console.error('Failed to update list', error);
    }
    return false;
  };

  return (
    <MyListContext.Provider value={{ myList, loading, isInList, toggleMyList }}>
      {children}
    </MyListContext.Provider>
  );
}

export function useMyList() {
  const context = useContext(MyListContext);
  if (context === undefined) {
    throw new Error('useMyList must be used within a MyListProvider');
  }
  return context;
}
