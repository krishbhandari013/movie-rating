/*
  WhyChooseUsSection — Three-column feature highlight section.

  Emphasises the value proposition: trusted reviews,
  vast movie collection, and a global community.
*/

"use client";
import SectionHeader from "./SectionHeader";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: "⭐",
    title: "Trusted Reviews",
    description:
      "Write and read authentic movie reviews from real people. No bots, no spam — just honest opinions from fellow movie enthusiasts.",
  },
  {
    icon: "🎬",
    title: "Vast Collection",
    description:
      "Explore thousands of movies spanning every genre, decade, and culture. From timeless classics to the latest blockbusters.",
  },
  {
    icon: "🌍",
    title: "Community Driven",
    description:
      "Join a global community of movie lovers. Share your thoughts, discover hidden gems, and connect with people who love cinema as much as you do.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <SectionHeader
        title="Why Choose Us"
        subtitle="We're building the ultimate destination for movie lovers"
      />
      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        {features.map((f, i) => (
          <FeatureCard
            key={f.title}
            icon={f.icon}
            title={f.title}
            description={f.description}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
