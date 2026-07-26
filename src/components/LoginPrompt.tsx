import Link from "next/link";

export default function LoginPrompt() {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 text-center">
      <p className="text-gray-300 text-lg mb-4">
        Login to write your review.
      </p>
      <Link
        href="/login"
        className="inline-block px-8 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg hover:opacity-90 transition-opacity"
      >
        Login
      </Link>
    </div>
  );
}
