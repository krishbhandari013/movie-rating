/*
  CategoriesSection — Responsive grid of genre category cards.

  Renders 8 categories in a 2/3/4-column grid.
  Each card uses a unique gradient, icon, and hover animation.
*/

"use client";
import SectionHeader from "./SectionHeader";
import CategoryCard from "./CategoryCard";

const categories = [
  "Action",
  "Comedy",
  "Drama",
  "Sci-Fi",
  "Thriller",
  "Animation",
  "Romance",
  "Fantasy",
];

export default function CategoriesSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <SectionHeader
        title="Browse by Category"
        subtitle="Find your next favorite movie by genre"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
        {categories.map((cat, i) => (
          <CategoryCard key={cat} name={cat} index={i} />
        ))}
      </div>
    </section>
  );
}
