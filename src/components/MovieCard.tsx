/*
  MovieCard — Displays movie poster, title, year, and a hover overlay
  with a "Read Reviews" button that links to /movie/[imdbID].
*/

import Link from "next/link";

export default function MovieCard({
  title,
  poster,
  year,
  imdbID,
}: {
  title: string;
  poster: string;
  year: string;
  imdbID: string;
}) {
  return (
    <div className="group relative border border-gray-700 rounded-xl p-3 text-center bg-[#111] hover:border-gray-500 transition-colors">
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={
            poster !== "N/A"
              ? poster
              : "https://via.placeholder.com/300x450?text=No+Poster"
          }
          alt={title}
          className="w-full h-72 object-cover rounded-lg transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            href={`/movie/${imdbID}`}
            className="px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Read Reviews
          </Link>
        </div>
      </div>

      <h3 className="mt-3 text-sm font-medium text-white truncate">
        {title}
      </h3>
      <p className="text-gray-500 text-xs mt-1">{year}</p>
    </div>
  );
}
