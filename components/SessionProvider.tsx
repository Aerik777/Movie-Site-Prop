'use client';

import { SessionProvider } from 'next-auth/react';
import { MyListProvider } from '@/context/MyListContext';

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <MyListProvider>{children}</MyListProvider>
    </SessionProvider>
  );
}
