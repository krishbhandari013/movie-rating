"use client";

import { useState, useEffect, useRef } from "react";
import MovieCard from "@/components/MovieCard";

const genres = [
  "Action", "Adventure", "Comedy", "Drama", "Fantasy",
  "Horror", "Romance", "Science Fiction", "Thriller", "Western"
];

export default function Movies() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) return;

    const timer = setTimeout(() => {
      fetchMovies(search, genre);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, genre]);

  useEffect(() => {
    fetchMovies("", "");
    isFirstRender.current = false;
  }, []);

  async function fetchMovies(querySearch: string, queryGenre: string) {
    setLoading(true);
    const query = [querySearch, queryGenre].filter(Boolean).join(" ") || "movies";
    const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=e8fd1f65`);
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  }

  function resetPage() {
    setSearch("");
    setGenre("");
    fetchMovies("", "");
  }

  function clearSearch() {
    setSearch("");
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 cursor-pointer" onClick={resetPage}>
        Movies
      </h1>

      <div className="flex gap-3 mb-6 flex-wrap items-center">
        <div className="relative flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-2 pl-3 pr-9 rounded border border-gray-300 box-border"
          />
          {search && (
            <button
              onClick={clearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-none border-none cursor-pointer text-lg text-gray-400"
            >
              ✕
            </button>
          )}
        </div>

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="py-2 px-3 rounded border border-gray-600 bg-black text-white"
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="flex justify-center mt-10">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
        </div>
      )}

      {!loading && movies.length === 0 ? (
        <p className="text-center text-gray-400 mt-10 text-lg">No Result found</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-5">
          {movies.map((m: { imdbID: string; Title: string; Poster: string; Year: string }) => (
            <MovieCard key={m.imdbID} title={m.Title} poster={m.Poster} year={m.Year} imdbID={m.imdbID} />
          ))}
        </div>
      )}
    </div>
  );
}