export default function Footer() {
  return (
    <footer className='bg-black/80 border-t border-white/10 mt-auto'>
      <div className='max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-4'>
        <div className='flex items-center gap-2'>
          <span className='text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400'>
            CineVerse
          </span>
        </div>
        <p className='text-gray-500 text-sm'>
          © {new Date().getFullYear()} CineVerse. Next.js + MongoDB Demo.
        </p>
      </div>
    </footer>
  );
}
