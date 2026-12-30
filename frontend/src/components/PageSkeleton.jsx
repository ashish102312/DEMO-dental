export default function PageSkeleton() {
  return (
    <div className="w-full animate-pulse">
      {/* Hero Skeleton */}
      <section className="flex min-h-[calc(100vh-84px)] items-center">
        <div className="grid w-full items-center gap-10 py-8 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 px-6 sm:px-10 lg:col-span-6 lg:pl-14 lg:pr-8">
            <div className="h-12 w-11/12 bg-white/70 sm:h-14" />
            <div className="h-12 w-4/5 bg-white/70 sm:h-14" />
            <div className="h-12 w-3/5 bg-[#004B50]/20 sm:h-14" />
            <div className="flex flex-wrap gap-5 pt-4">
              <div className="h-14 w-52 bg-white/80" />
              <div className="h-14 w-56 bg-[#004B50]/25" />
            </div>
            <div className="flex gap-5 pt-4">
              <div className="h-12 w-12 rounded-full bg-[#004B50]/15" />
              <div className="h-12 w-12 rounded-full bg-[#004B50]/15" />
              <div className="h-12 w-12 rounded-full bg-[#004B50]/15" />
            </div>
          </div>

          <div className="px-6 sm:px-10 lg:col-span-6 lg:px-0">
            <div className="ml-auto h-[300px] w-full rounded-3xl bg-white/60 sm:h-[400px] lg:h-[560px] xl:h-[620px] lg:rounded-none lg:rounded-l-full" />
          </div>
        </div>
      </section>

      {/* Services Skeleton */}
      <section className="w-full px-6 py-20 sm:px-10 lg:px-14">
        <div className="h-3 w-28 bg-[#004B50]/20" />
        <div className="mt-3 h-9 w-80 max-w-full bg-white/70" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200/70 bg-white/80 p-6"
            >
              <div className="h-6 w-24 rounded-full bg-[#004B50]/15" />
              <div className="mt-4 h-6 w-3/4 bg-slate-200" />
              <div className="mt-3 h-4 w-full bg-slate-100" />
              <div className="mt-2 h-4 w-5/6 bg-slate-100" />
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Skeleton */}
      <section className="w-full bg-white/60 px-6 py-16 sm:px-10 lg:px-14">
        <div className="h-3 w-32 bg-[#004B50]/20" />
        <div className="mt-3 h-9 w-72 max-w-full bg-slate-200" />
        <div className="mt-10 flex gap-6 overflow-hidden">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="w-[300px] shrink-0 border border-slate-200 bg-white sm:w-[380px] lg:w-[440px]"
            >
              <div className="h-60 w-full bg-slate-200 sm:h-72" />
              <div className="p-6 space-y-2">
                <div className="h-5 w-2/3 bg-slate-200" />
                <div className="h-4 w-full bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
