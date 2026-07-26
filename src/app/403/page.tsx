import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
      <h1 className="text-6xl font-bold text-red-500">403</h1>
      <h2 className="text-2xl font-semibold">Access Denied</h2>
      <p className="text-gray-400">You do not have permission to access this page.</p>
      <Link
        href="/"
        className="px-6 py-2 bg-yellow-600 text-black rounded-lg hover:bg-yellow-500 transition"
      >
        Go Home
      </Link>
    </div>
  );
}
