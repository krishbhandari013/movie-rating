"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Clock, Trash2, Edit3, X, Film, Mail, Calendar, AlertTriangle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import StarRating from "@/components/StarRating";
import LoadingSkeleton from "@/components/LoadingSkeleton";

interface MovieInfo {
  id: string;
  imdbID: string;
  title: string;
  year: string;
}

interface Review {
  id: string;
  comment: string;
  rating: number;
  createdAt: string;
  movie: MovieInfo;
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewsError, setReviewsError] = useState("");

  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editComment, setEditComment] = useState("");
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    fetch("/api/review/user")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load reviews");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setReviews(data.reviews);
          setReviewsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReviewsError("Failed to load reviews");
          setReviewsLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [user]);

  function openEdit(review: Review) {
    setEditingReview(review);
    setEditRating(review.rating);
    setEditComment(review.comment);
    setEditError("");
  }

  function closeEdit() {
    setEditingReview(null);
    setEditRating(0);
    setEditComment("");
    setEditError("");
  }

  async function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingReview) return;
    if (editComment.length < 10) {
      setEditError("Comment must be at least 10 characters");
      return;
    }
    setEditLoading(true);
    setEditError("");
    try {
      const res = await fetch(`/api/review/${editingReview.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: editRating, comment: editComment }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update review");
      }
      const refreshRes = await fetch("/api/review/user");
      if (refreshRes.ok) {
        const refreshData = await refreshRes.json();
        setReviews(refreshData.reviews);
      }
      closeEdit();
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Failed to update review");
    } finally {
      setEditLoading(false);
    }
  }

  async function handleDelete() {
    if (!deletingId) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/review/${deletingId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete review");
      setReviews((prev) => prev.filter((r) => r.id !== deletingId));
      setDeletingId(null);
    } catch {
      setReviewsError("Failed to delete review");
    } finally {
      setDeleteLoading(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update password");
      }
      setPasswordSuccess("Password updated successfully");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : "Failed to update password");
    } finally {
      setPasswordLoading(false);
    }
  }

  if (authLoading) return <LoadingSkeleton />;
  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto space-y-8"
      >
        <div className="flex items-center gap-3">
          <User className="w-7 h-7 text-yellow-500" />
          <h1 className="text-3xl font-bold text-white">Profile</h1>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-2xl font-bold text-black mx-auto mb-4">
                {user.username.slice(0, 2).toUpperCase()}
              </div>
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-2 text-white">
                  <User className="w-4 h-4 text-yellow-500" />
                  <span className="font-semibold">{user.username}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })}</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Lock className="w-5 h-5 text-yellow-500" />
                <h2 className="text-lg font-semibold text-white">Change Password</h2>
              </div>
              <form onSubmit={handlePasswordChange} className="space-y-4">
                <input
                  type="password"
                  placeholder="Current password"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  required
                  className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-yellow-500"
                />
                <input
                  type="password"
                  placeholder="New password"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  required
                  minLength={6}
                  className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-yellow-500"
                />
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  required
                  minLength={6}
                  className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-yellow-500"
                />
                {passwordError && (
                  <p className="text-red-400 text-xs">{passwordError}</p>
                )}
                {passwordSuccess && (
                  <p className="text-green-400 text-xs">{passwordSuccess}</p>
                )}
                <motion.button
                  type="submit"
                  disabled={passwordLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg text-sm disabled:opacity-50"
                >
                  {passwordLoading ? "Updating..." : "Update Password"}
                </motion.button>
              </form>
            </motion.div>
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Film className="w-5 h-5 text-yellow-500" />
              <h2 className="text-xl font-semibold text-white">My Reviews</h2>
              <span className="text-gray-500 text-sm ml-auto">
                {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>

            {reviewsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-32 bg-white/5 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : reviewsError ? (
              <p className="text-red-400 text-sm">{reviewsError}</p>
            ) : reviews.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <Film className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">No reviews yet</p>
                <Link
                  href="/pages/movies"
                  className="inline-block mt-4 text-yellow-500 hover:underline text-sm"
                >
                  Browse movies to review
                </Link>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review, index) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Link
                            href={`/movie/${review.movie.imdbID}`}
                            className="font-semibold text-white hover:text-yellow-500 transition-colors"
                          >
                            {review.movie.title}
                          </Link>
                          <span className="text-xs text-gray-500">({review.movie.year})</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <StarRating rating={review.rating} size={16} />
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(review.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        <p className="mt-2 text-gray-300 text-sm leading-relaxed line-clamp-3">
                          {review.comment}
                        </p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openEdit(review)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-yellow-500"
                          title="Edit review"
                        >
                          <Edit3 className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setDeletingId(review.id)}
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-red-500"
                          title="Delete review"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {editingReview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeEdit}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-gray-900 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Edit Review</h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={closeEdit}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Reviewing <span className="text-white">{editingReview.movie.title}</span>
              </p>
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Rating</label>
                  <StarRating
                    rating={editRating}
                    onChange={setEditRating}
                    interactive
                    size={28}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Comment</label>
                  <textarea
                    value={editComment}
                    onChange={(e) => setEditComment(e.target.value)}
                    required
                    minLength={10}
                    maxLength={1000}
                    rows={4}
                    className="w-full bg-black/40 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-yellow-500 resize-none"
                  />
                </div>
                {editError && (
                  <p className="text-red-400 text-xs">{editError}</p>
                )}
                <div className="flex gap-3 justify-end">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={closeEdit}
                    className="px-4 py-2 rounded-lg border border-gray-700 text-gray-300 text-sm hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    disabled={editLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg text-sm disabled:opacity-50"
                  >
                    {editLoading ? "Saving..." : "Save Changes"}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deletingId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => !deleteLoading && setDeletingId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-gray-900 border border-white/10 rounded-2xl p-6 text-center"
            >
              <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Delete Review?</h3>
              <p className="text-sm text-gray-400 mb-6">
                This action cannot be undone.
              </p>
              <div className="flex gap-3 justify-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={deleteLoading}
                  onClick={() => setDeletingId(null)}
                  className="px-4 py-2 rounded-lg border border-gray-700 text-gray-300 text-sm hover:bg-white/5 transition-colors disabled:opacity-50"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={deleteLoading}
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {deleteLoading ? "Deleting..." : "Delete"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
