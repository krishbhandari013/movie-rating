"use client";

import { useEffect, useState } from "react";

// Define the shape of a user from the API
interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
  _count: { reviews: number };
}

interface UsersResponse {
  users: User[];
  total: number;
  page: number;
  totalPages: number;
}

export default function AdminUsers() {
  const [data, setData] = useState<UsersResponse | null>(null);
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

  // Fetch users from the API
  async function fetchUsers() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      params.set("page", page.toString());
      params.set("limit", "20");

      const res = await fetch(`/api/admin/users?${params}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error("Failed to fetch users", err);
    } finally {
      setLoading(false);
    }
  }

  // Fetch when debouncedSearch or page changes
  useEffect(() => {
    fetchUsers();
  }, [debouncedSearch, page]);

  // Delete a user
  async function handleDelete(userId: string) {
    const confirm = window.confirm("Delete this user and all their reviews? This cannot be undone.");
    if (!confirm) return;

    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchUsers();
      } else {
        alert("Failed to delete user");
      }
    } catch (err) {
      console.error("Delete error", err);
    }
  }

  // Format date
  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric", month: "short", day: "numeric",
    });
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">👤 All Users</h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by username or email..."
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="w-full max-w-md bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white mb-6"
      />

      {/* Loading */}
      {loading && <p className="text-gray-500">Loading users...</p>}

      {/* Empty */}
      {!loading && data && data.users.length === 0 && (
        <p className="text-gray-500">No users found.</p>
      )}

      {/* Users table */}
      {!loading && data && data.users.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-800 text-left text-gray-400">
                  <th className="py-2 px-3">Username</th>
                  <th className="py-2 px-3">Email</th>
                  <th className="py-2 px-3">Role</th>
                  <th className="py-2 px-3">Reviews</th>
                  <th className="py-2 px-3">Joined</th>
                  <th className="py-2 px-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((user) => (
                  <tr key={user.id} className="border-b border-gray-900 hover:bg-gray-900">
                    <td className="py-2 px-3 text-white">{user.username}</td>
                    <td className="py-2 px-3 text-gray-400">{user.email}</td>
                    <td className="py-2 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        user.role === "ADMIN" ? "bg-yellow-600 text-black" : "bg-gray-700 text-gray-300"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-gray-300">{user._count.reviews}</td>
                    <td className="py-2 px-3 text-gray-500 text-sm">{formatDate(user.createdAt)}</td>
                    <td className="py-2 px-3">
                      <button
                        onClick={() => handleDelete(user.id)}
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
