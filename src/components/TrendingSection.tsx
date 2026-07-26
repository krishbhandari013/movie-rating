/*
  TrendingSection — Displays a responsive grid of trending movie cards.

  Receives movie data fetched server-side (from page.tsx).
  Maps each movie to a TrendingMovieCard component.
  Grid adapts: 2 cols mobile → 3 tablet → 4 desktop → 5 wide.

  Props:
    movies — Array of OMDB movie objects (from detail endpoint: i=imdbID)
*/

"use client";
import SectionHeader from "./SectionHeader";
import TrendingMovieCard from "./TrendingMovieCard";

/* Shape of an OMDB movie detail response (fields we consume) */
interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Genre?: string;
  imdbRating?: string;
}

interface Props {
  movies: Movie[];
}

export default function TrendingSection({ movies }: Props) {
  if (!movies.length) return null;

  return (
    <section id="trending" className="py-20 px-4 max-w-7xl mx-auto">
      <SectionHeader
        title="Trending Now"
        subtitle="Most popular movies this week"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-4 md:gap-5">
        {movies.map((movie, i) => (
          <TrendingMovieCard
            key={movie.imdbID}
            title={movie.Title}
            year={movie.Year}
            poster={movie.Poster}
            /* OMDB returns genre as "Drama, Crime" — take the first one */
            genre={movie.Genre?.split(", ")[0] || "Popular"}
            rating={parseFloat(movie.imdbRating || "0")}
            /*
              Derive a "community rating" (1-5 scale) from the IMDb rating (1-10)
              for visual variety alongside the IMDb star badge.
            */
            communityRating={
              Math.round(
                ((parseFloat(movie.imdbRating || "0") / 10) * 4.5 + 0.3) * 10,
              ) / 10
            }
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
