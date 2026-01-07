'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Film, Search, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setShowSearch(false);
    }
  };

  return (
    <nav className='fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <Link href='/' className='flex items-center gap-2 group'>
            <Film className='w-8 h-8 text-indigo-500 group-hover:rotate-12 transition-transform' />
            <span className='text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400'>
              CineVerse
            </span>
          </Link>

          <div className='hidden md:flex items-center space-x-8'>
            <Link
              href='/'
              className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
            >
              Home
            </Link>
            <Link
              href='/movies'
              className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
            >
              Movies
            </Link>
            <Link
              href='/shows'
              className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
            >
              TV Shows
            </Link>
            <Link
              href='/mylist'
              className='text-gray-300 hover:text-white transition-colors text-sm font-medium'
            >
              My List
            </Link>
          </div>

          <div className='hidden md:flex items-center gap-4'>
            <AnimatePresence>
              {showSearch && (
                <motion.form
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearch}
                  className='overflow-hidden'
                >
                  <input
                    type='text'
                    placeholder='Search...'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full bg-white/10 text-white px-3 py-1 rounded-full text-sm outline-none focus:bg-white/20 transition-colors'
                    autoFocus
                  />
                </motion.form>
              )}
            </AnimatePresence>
            <button
              onClick={() => setShowSearch(!showSearch)}
              className='p-2 text-gray-400 hover:text-white transition-colors'
            >
              <Search className='w-5 h-5' />
            </button>
            {session ? (
              <div className='flex items-center gap-4'>
                <span className='text-sm text-gray-300 hidden lg:block'>
                  {session.user?.name}
                </span>
                <button
                  onClick={() => signOut()}
                  className='px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-full transition-colors'
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                href='/login'
                className='px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-full transition-colors'
              >
                Sign In
              </Link>
            )}
          </div>

          <div className='md:hidden'>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='text-gray-300 hover:text-white p-2'
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className='md:hidden bg-zinc-900/95 backdrop-blur-xl border-b border-white/10 overflow-hidden'
          >
            <div className='px-4 pt-2 pb-6 space-y-1'>
              <Link
                href='/'
                className='block px-3 py-2 text-base font-medium text-white bg-white/10 rounded-md'
              >
                Home
              </Link>
              <Link
                href='#'
                className='block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md'
              >
                Movies
              </Link>
              <Link
                href='#'
                className='block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md'
              >
                TV Shows
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
