'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid credentials');
        return;
      }

      router.replace('/');
      router.refresh(); // Refresh to update session state in components
    } catch (error) {
      console.log(error);
      setError('Something went wrong');
    }
  };

  return (
    <div className='grid place-items-center h-screen bg-neutral-900 text-white'>
      <div className='shadow-lg p-5 rounded-lg border-t-4 border-green-400 bg-neutral-800 w-full max-w-md'>
        <h1 className='text-xl font-bold my-4'>Login</h1>

        <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type='text'
            placeholder='Email'
            className='w-full bg-neutral-700 border border-neutral-600 rounded px-3 py-2 text-white placeholder-neutral-400 focus:outline-none focus:border-green-400'
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            type='password'
            placeholder='Password'
            className='w-full bg-neutral-700 border border-neutral-600 rounded px-3 py-2 text-white placeholder-neutral-400 focus:outline-none focus:border-green-400'
          />
          <button className='bg-green-600 text-white font-bold cursor-pointer px-6 py-2 rounded hover:bg-green-700 transition'>
            Login
          </button>

          {error && (
            <div className='bg-red-500 text-white w-fit text-sm py-1 px-3 rounded-md mt-2'>
              {error}
            </div>
          )}

          <Link
            className='text-sm mt-3 text-right block hover:underline'
            href={'/register'}
          >
            Don't have an account? <span className='underline'>Register</span>
          </Link>
        </form>
      </div>
    </div>
  );
}
