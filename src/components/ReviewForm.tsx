"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import StarRating from "./StarRating";

interface Props {
  initialRating?: number;
  initialComment?: string;
  onSubmit: (rating: number, comment: string) => Promise<void>;
  isUpdate?: boolean;
}

export default function ReviewForm({
  initialRating = 0,
  initialComment = "",
  onSubmit,
  isUpdate = false,
}: Props) {
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState(initialComment);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (rating < 1) {
      setError("Please select a rating");
      return;
    }
    if (comment.length < 10) {
      setError("Comment must be at least 10 characters");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(rating, comment);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 space-y-4"
    >
      <h3 className="text-lg font-semibold text-white">
        {isUpdate ? "Update Your Review" : "Write a Review"}
      </h3>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Your Rating</label>
        <StarRating
          rating={rating}
          onChange={setRating}
          interactive
          size={32}
        />
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Your Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tell us what you think about this movie..."
          rows={4}
          className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 resize-none"
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg disabled:opacity-50"
      >
        {submitting
          ? "Submitting..."
          : isUpdate
            ? "Update Review"
            : "Submit Review"}
      </motion.button>
    </motion.form>
  );
}
