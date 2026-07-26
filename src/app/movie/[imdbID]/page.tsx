/*
  Movie Review Page — /movie/[imdbID]

  Displays:
    - Movie poster, title, year
    - Average rating with star display
    - List of user reviews (newest first)
    - Write review form (if logged in) or login prompt (if not)
    - Pre-fills the form if the user has already reviewed (allows update)

  Data flow:
    1. Fetches movie + reviews from GET /api/movie/[imdbID]
    2. Checks auth state via GET /api/auth/me
    3. If user has a review, passes it as initial data to ReviewForm
    4. POST /api/review for new reviews, PATCH /api/review/[id] for updates
*/

"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import ReviewCard from "@/components/ReviewCard";
import ReviewForm from "@/components/ReviewForm";
import LoginPrompt from "@/components/LoginPrompt";
import AverageRating from "@/components/AverageRating";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useAuth } from "@/hooks/useAuth";

interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: { id: string; username: string };
}

interface MovieData {
  id: string;
  imdbID: string;
  title: string;
  year: string;
  reviews: Review[];
}

export default function MovieReviewPage() {
  const params = useParams();
  const imdbID = params.imdbID as string;

  const { user, loading: authLoading } = useAuth();

  const [movie, setMovie] = useState<MovieData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMovie = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/movie/${imdbID}`);
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to load movie");
      }
      const data = await res.json();
      setMovie(data.movie);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [imdbID]);

  useEffect(() => {
    fetchMovie();
  }, [fetchMovie]);

  const existingReview = movie?.reviews.find((r) => r.user.id === user?.id);

  const totalReviews = movie?.reviews.length || 0;
  const averageRating =
    totalReviews > 0
      ? movie!.reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews
      : 0;

  async function handleSubmitReview(rating: number, comment: string) {
    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment, imdbID }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Failed to submit review");
    }

    await fetchMovie();
  }

  async function handleUpdateReview(rating: number, comment: string) {
    if (!existingReview) return;

    const res = await fetch(`/api/review/${existingReview.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, comment }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Failed to update review");
    }

    await fetchMovie();
  }

  if (loading || authLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center">
        <p className="text-red-400 text-lg">{error}</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 text-lg">Movie not found</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-8"
      >
        <div className="w-full md:w-72 shrink-0">
          <img
            src={`https://img.omdbapi.com/?i=${imdbID}&apikey=e8fd1f65`}
            alt={movie.title}
            className="w-full rounded-xl shadow-lg"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://via.placeholder.com/300x450?text=No+Poster";
            }}
          />
        </div>

        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              {movie.title}
            </h1>
            <p className="text-gray-400 text-lg mt-1">{movie.year}</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
            <AverageRating
              averageRating={averageRating}
              totalReviews={totalReviews}
            />
          </div>
        </div>
      </motion.div>

      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Reviews ({totalReviews})
        </h2>

        {totalReviews === 0 && (
          <p className="text-gray-500 text-center py-8">
            No reviews yet. Be the first to review!
          </p>
        )}

        {movie.reviews.map((review, i) => (
          <ReviewCard
            key={review.id}
            username={review.user.username}
            rating={review.rating}
            comment={review.comment}
            createdAt={review.createdAt}
            index={i}
          />
        ))}
      </div>

      <div className="mt-10">
        {user ? (
          <ReviewForm
            initialRating={existingReview?.rating || 0}
            initialComment={existingReview?.comment || ""}
            onSubmit={
              existingReview ? handleUpdateReview : handleSubmitReview
            }
            isUpdate={!!existingReview}
          />
        ) : (
          <LoginPrompt />
        )}
      </div>
    </div>
  );
}
