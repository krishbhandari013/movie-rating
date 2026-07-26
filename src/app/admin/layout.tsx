"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Simple sidebar navigation links
const sidebarLinks = [
  { href: "/admin", label: "Home", emoji: "🏠" },
  { href: "/admin/reviews", label: "Reviews", emoji: "⭐" },
  { href: "/admin/users", label: "Users", emoji: "👤" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  // Only admin users can access this page
  useEffect(() => {
    if (!loading && (!user || user.role !== "ADMIN")) {
      router.push("/403");
    }
  }, [user, loading, router]);

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-yellow-500 text-xl">Loading...</div>
      </div>
    );
  }

  // Don't render anything if not admin
  if (!user || user.role !== "ADMIN") {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
      <div className="w-56 bg-gray-900 min-h-screen p-4 border-r border-gray-800">
        <div className="text-xl font-bold text-yellow-500 mb-6">Admin Panel</div>
        <nav className="space-y-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 rounded ${
                  isActive ? "bg-yellow-600 text-black font-bold" : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                {link.emoji} {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-8 pt-4 border-t border-gray-800">
          <Link href="/" className="text-sm text-gray-500 hover:text-white">
            ← Back to Site
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6">
        {children}
      </div>
    </div>
  );
}
