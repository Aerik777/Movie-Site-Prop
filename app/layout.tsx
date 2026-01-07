import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from '@/components/SessionProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CineVerse - Premium Movie Discovery',
  description: 'Discover the latest and greatest movies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body
        className={`${inter.className} bg-black min-h-screen flex flex-col`}
      >
        <AuthProvider>
          <Navbar />
          <main className='flex-grow pt-16'>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
