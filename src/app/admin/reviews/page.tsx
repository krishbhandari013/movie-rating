"use client";

import { useEffect, useState } from "react";

// Define the shape of a review from the API
interface Review {
  id: string;
  comment: string;
  rating: number;
  createdAt: string;
  user: { username: string };
  movie: { title: string };
}

interface ReviewsResponse {
  reviews: Review[];
  total: number;
  page: number;
  totalPages: number;
}

export default function AdminReviews() {
  const [data, setData] = useState<ReviewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");        // updates on every keystroke
  const [debouncedSearch, setDebouncedSearch] = useState(""); // updates after user stops typing
  const [page, setPage] = useState(1);

  // Debounce: wait 300ms after user stops typing before updating debouncedSearch
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Fetch reviews from the API
  async function fetchReviews() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      params.set("page", page.toString());
      params.set("limit", "20");

      const res = await fetch(`/api/admin/reviews?${params}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    } finally {
      setLoading(false);
    }
  }

  // Fetch when debouncedSearch or page changes
  useEffect(() => {
    fetchReviews();
  }, [debouncedSearch, page]);

  // Delete a review
  async function handleDelete(reviewId: string) {
    const confirm = window.confirm("Delete this review? This cannot be undone.");
    if (!confirm) return;

    try {
      const res = await fetch(`/api/admin/reviews/${reviewId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchReviews(); // Refresh the list
      } else {
        alert("Failed to delete review");
      }
    } catch (err) {
      console.error("Delete error", err);
    }
  }

  // Format date for display
  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric",
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">⭐ All Reviews</h1>

      {/* Simple search bar */}
      <input
        type="text"
        placeholder="Search by movie name..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="w-full max-w-md bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white mb-6"
      />

      {/* Loading state */}
      {loading && <p className="text-gray-500">Loading reviews...</p>}

      {/* Empty state */}
      {!loading && data && data.reviews.length === 0 && (
        <p className="text-gray-500">No reviews found.</p>
      )}

      {/* Reviews table */}
      {!loading && data && data.reviews.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-left text-gray-400">
                  <th className="py-2 px-3">User</th>
                  <th className="py-2 px-3">Movie</th>
                  <th className="py-2 px-3">Rating</th>
                  <th className="py-2 px-3">Comment</th>
                  <th className="py-2 px-3">Date</th>
                  <th className="py-2 px-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.reviews.map((review) => (
                  <tr key={review.id} className="border-b border-gray-900 hover:bg-gray-900">
                    <td className="py-2 px-3 text-white">{review.user.username}</td>
                    <td className="py-2 px-3 text-gray-300">{review.movie.title}</td>
                    <td className="py-2 px-3 text-yellow-500">{"★".repeat(review.rating)}</td>
                    <td className="py-2 px-3 text-gray-400 max-w-xs truncate">{review.comment}</td>
                    <td className="py-2 px-3 text-gray-500 text-sm">{formatDate(review.createdAt)}</td>
                    <td className="py-2 px-3">
                      <button
                        onClick={() => handleDelete(review.id)}
                        className="text-red-500 hover:text-red-400 text-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page <= 1}
              className="px-3 py-1 bg-gray-800 rounded disabled:opacity-50"
            >
              ← Prev
            </button>
            <span className="text-gray-400">
              Page {data.page} of {data.totalPages}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= data.totalPages}
              className="px-3 py-1 bg-gray-800 rounded disabled:opacity-50"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
