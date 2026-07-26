/*
  Home page — server component (App Router).
  Fetches trending movie data server-side from the OMDB API,
  then passes it to client components for rendering.
  ISR caches the result for 24 hours (revalidate: 86400).
*/

import HeroSection from "@/components/HeroSection";
import TrendingSection from "@/components/TrendingSection";
import CategoriesSection from "@/components/CategoriesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";

/* Curated list of popular IMDB IDs for the trending section */
const MOVIE_IDS = [
  "tt0111161", /* The Shawshank Redemption */
  "tt0068646", /* The Godfather              */
  "tt0468569", /* The Dark Knight            */
  "tt1375666", /* Inception                  */
  "tt0110912", /* Pulp Fiction               */
  "tt0137523", /* Fight Club                 */
  "tt0109830", /* Forrest Gump               */
  "tt0816692", /* Interstellar               */
];

export default async function Home() {
  /* Fetch full movie details (incl. Poster, Genre, imdbRating) from OMDB */
  let movies: any[] = [];

  try {
    const promises = MOVIE_IDS.map((id) =>
      fetch(
        `https://www.omdbapi.com/?i=${id}&plot=short&apikey=e8fd1f65`,
        { next: { revalidate: 86400 } },  /* Cache for 24 hours */
      ).then((r) => r.json()),
    );
    const results = await Promise.all(promises);
    movies = results.filter((m) => m.Response !== "False");
  } catch (e) {
    console.error("Failed to fetch trending movies", e);
  }

  return (
    <main>
      {/* Section 1 — Full-screen hero with cinematic background */}
      <HeroSection />
      {/* Section 2 — Trending movie cards fetched from OMDB */}
      <TrendingSection movies={movies} />
      {/* Section 3 — Genre category cards */}
      <CategoriesSection />
      {/* Section 4 — Why Choose Us feature cards */}
      <WhyChooseUsSection />
    </main>
  );
}
