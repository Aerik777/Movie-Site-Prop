import dbConnect from '@/lib/mongodb';
import Movie from '@/models/Movie';
import Show from '@/models/Show';
import { NextResponse } from 'next/server';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

interface TMDBShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  first_air_date: string;
  vote_average: number;
  genre_ids: number[];
}

interface TMDBShowDetails extends TMDBShow {
  number_of_seasons: number;
}

async function fetchGenres(
  type: 'movie' | 'tv'
): Promise<Record<number, string>> {
  const res = await fetch(
    `${TMDB_BASE_URL}/genre/${type}/list?api_key=${TMDB_API_KEY}&language=en-US`
  );
  const data = await res.json();
  const genreMap: Record<number, string> = {};
  data.genres.forEach((g: { id: number; name: string }) => {
    genreMap[g.id] = g.name;
  });
  return genreMap;
}

async function fetchMovies(genreMap: Record<number, string>) {
  const res = await fetch(
    `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
  );
  const data = await res.json();
  return data.results.map((movie: TMDBMovie) => ({
    title: movie.title,
    description: movie.overview,
    poster: `${IMAGE_BASE_URL}${movie.poster_path}`,
    year: movie.release_date ? new Date(movie.release_date).getFullYear() : 0,
    rating: movie.vote_average,
    genre: movie.genre_ids.map((id) => genreMap[id]).filter(Boolean),
  }));
}

async function fetchShows(genreMap: Record<number, string>) {
  const res = await fetch(
    `${TMDB_BASE_URL}/tv/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
  );
  const data = await res.json();

  // We need details to get season count
  const showsWithDetails = await Promise.all(
    data.results.slice(0, 10).map(async (show: TMDBShow) => {
      const detailRes = await fetch(
        `${TMDB_BASE_URL}/tv/${show.id}?api_key=${TMDB_API_KEY}&language=en-US`
      );
      const detailData: TMDBShowDetails = await detailRes.json();
      return {
        title: show.name,
        description: show.overview,
        poster: `${IMAGE_BASE_URL}${show.poster_path}`,
        year: show.first_air_date
          ? new Date(show.first_air_date).getFullYear()
          : 0,
        rating: show.vote_average,
        genre: show.genre_ids.map((id) => genreMap[id]).filter(Boolean),
        seasons: detailData.number_of_seasons || 1,
      };
    })
  );

  return showsWithDetails;
}

export async function GET() {
  try {
    if (!TMDB_API_KEY) {
      return NextResponse.json(
        { error: 'TMDB_API_KEY is missing' },
        { status: 500 }
      );
    }

    await dbConnect();

    const movieGenres = await fetchGenres('movie');
    const showGenres = await fetchGenres('tv');

    const movies = await fetchMovies(movieGenres);
    const shows = await fetchShows(showGenres);

    // Clear existing data
    await Movie.deleteMany({});
    await Show.deleteMany({});

    // Insert new data
    await Movie.insertMany(movies);
    await Show.insertMany(shows);

    return NextResponse.json({
      message: 'Database seeded successfully from TMDB',
      moviesCount: movies.length,
      showsCount: shows.length,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
