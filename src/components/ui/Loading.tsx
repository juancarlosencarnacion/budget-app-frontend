export default function Loading() {
  return (
    <div className="text-white flex flex-col gap-5 w-full animate-pulse">
      {/* Title Section Skeleton */}
      <section className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="w-full flex flex-col gap-2">
          <div className="h-9 w-40 bg-white/10 rounded-xl" />
          <div className="h-4 w-64 bg-white/6 rounded-lg" />
        </div>

        <div className="flex flex-col gap-3 w-full sm:items-end">
          <div className="h-11 w-full sm:w-40 bg-white/10 rounded-2xl" />
          <div className="h-9 w-50 bg-white/6 rounded-2xl" />
        </div>
      </section>

      {/* Expense Groups Skeleton */}
      <section className="flex flex-col gap-6 mt-2">
        {[1, 2, 3].map((group) => (
          <div key={group} className="flex flex-col gap-3">
            {/* Date header */}
            <div className="flex items-center justify-between">
              <div
                className="h-4 bg-white/10 rounded-lg"
                style={{ width: `${60 + group * 20}px` }}
              />
              <div className="h-4 w-16 bg-white/6 rounded-lg" />
            </div>

            {/* Expense rows */}
            <div className="flex flex-col gap-2">
              {Array.from({ length: group === 2 ? 3 : 2 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white/4 border border-white/8 rounded-2xl px-4 py-3 gap-4"
                >
                  {/* Icon */}
                  <div className="w-9 h-9 rounded-xl bg-white/10 shrink-0" />

                  {/* Name + category */}
                  <div className="flex flex-col gap-1.5 flex-1">
                    <div
                      className="h-3.5 bg-white/10 rounded-md"
                      style={{ width: `${50 + ((i + group) % 3) * 20}%` }}
                    />
                    <div className="h-3 w-20 bg-white/6 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
