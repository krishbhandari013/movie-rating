export default function LoadingSkeleton() {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-pulse">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-72 shrink-0">
          <div className="w-full aspect-[2/3] bg-gray-800 rounded-xl shadow-lg" />
        </div>
        <div className="flex-1 space-y-6">
          <div>
            <div className="h-9 bg-gray-800 rounded w-3/4" />
            <div className="h-5 bg-gray-800 rounded w-24 mt-1" />
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-7 h-7 bg-gray-800 rounded" />
                ))}
              </div>
              <div className="h-8 bg-gray-800 rounded w-20" />
              <div className="h-4 bg-gray-800 rounded w-44" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <div className="h-7 bg-gray-800 rounded w-36" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-800 shrink-0" />
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-4 bg-gray-800 rounded w-24" />
                  <div className="h-3 bg-gray-800 rounded w-20" />
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-4 h-4 bg-gray-800 rounded" />
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="h-3.5 bg-gray-800 rounded w-full" />
                  <div className="h-3.5 bg-gray-800 rounded w-2/3" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-white/5 border border-white/10 rounded-xl p-6 space-y-4">
        <div className="h-5 bg-gray-800 rounded w-40" />
        <div className="space-y-2">
          <div className="h-3.5 bg-gray-800 rounded w-24" />
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-8 h-8 bg-gray-800 rounded" />
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3.5 bg-gray-800 rounded w-24" />
          <div className="h-24 bg-gray-800 rounded w-full" />
        </div>
        <div className="h-11 bg-gray-800 rounded w-32" />
      </div>
    </div>
  );
}
