import StarRating from "./StarRating";

interface Props {
  averageRating: number;
  totalReviews: number;
}

export default function AverageRating({ averageRating, totalReviews }: Props) {
  if (totalReviews === 0) {
    return (
      <div className="text-center">
        <p className="text-gray-500 text-lg">No reviews yet</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <StarRating rating={Math.round(averageRating)} size={28} />
      <p className="text-2xl font-bold text-white">
        {averageRating.toFixed(1)} / 5
      </p>
      <p className="text-gray-400 text-sm">
        Based on {totalReviews} {totalReviews === 1 ? "review" : "reviews"}
      </p>
    </div>
  );
}
