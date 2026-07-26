"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminHome() {
  const [stats, setStats] = useState({ reviews: 0, users: 0 });

  useEffect(() => {
    async function loadStats() {
      try {
        const [revRes, usrRes] = await Promise.all([
          fetch("/api/admin/reviews?limit=1"),
          fetch("/api/admin/users?limit=1"),
        ]);
        const rev = await revRes.json();
        const usr = await usrRes.json();
        setStats({ reviews: rev.total || 0, users: usr.total || 0 });
      } catch {
        // ignore
      }
    }
    loadStats();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Admin Panel</h1>
      <p className="text-gray-500 mb-8">Manage reviews and users for the movie review app.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
        <Link
          href="/admin/reviews"
          className="block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-yellow-600 transition"
        >
          <div className="text-3xl mb-2">⭐</div>
          <h2 className="text-lg font-bold text-white mb-1">Reviews</h2>
          <p className="text-gray-500 text-sm mb-3">View all reviews across movies.</p>
          <span className="text-yellow-500 font-bold text-xl">{stats.reviews}</span>
          <span className="text-gray-600 text-sm ml-1">total</span>
        </Link>

        <Link
          href="/admin/users"
          className="block bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-600 transition"
        >
          <div className="text-3xl mb-2">👤</div>
          <h2 className="text-lg font-bold text-white mb-1">Users</h2>
          <p className="text-gray-500 text-sm mb-3">View and manage registered users.</p>
          <span className="text-blue-500 font-bold text-xl">{stats.users}</span>
          <span className="text-gray-600 text-sm ml-1">total</span>
        </Link>
      </div>
    </div>
  );
}
