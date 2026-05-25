import { cn } from "@/lib/utils";

function Bone({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded bg-bg-overlay",
        "before:absolute before:inset-0 before:shimmer-bg",
        className
      )}
    />
  );
}

export function HeroSkeleton() {
  return (
    <div className="col-span-full lg:col-span-2 rounded-xl border border-line bg-bg-raised p-5 lg:p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <Bone className="h-3 w-14 mb-2" />
          <Bone className="h-5 w-40" />
        </div>
        <Bone className="h-7 w-14 rounded" />
      </div>
      <Bone className="h-16 w-full rounded-lg mb-5" />
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <Bone className="h-5 w-10 mb-1" />
            <Bone className="h-3 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="rounded-xl border border-line bg-bg-raised p-4">
      <div className="flex items-start justify-between mb-3.5">
        <Bone className="w-8 h-8 rounded" />
      </div>
      <Bone className="h-3.5 w-3/4 mb-1" />
      <Bone className="h-3 w-1/2 mb-3.5" />
      <Bone className="h-[3px] w-full rounded-full mb-2" />
      <div className="flex justify-between">
        <Bone className="h-3 w-6" />
        <div className="flex gap-0.5">
          {[1,2,3,4].map(i => <Bone key={i} className="w-1 h-1 rounded-full" />)}
        </div>
      </div>
    </div>
  );
}

export function ActivitySkeleton() {
  return (
    <div className="rounded-xl border border-line bg-bg-raised col-span-full lg:col-span-1">
      <div className="px-4 pt-4 pb-3 border-b border-line">
        <Bone className="h-3.5 w-16 mb-1" />
        <Bone className="h-3 w-24" />
      </div>
      <div className="px-4 py-4">
        <div className="flex gap-[3px]">
          {Array.from({ length: 12 }).map((_, wi) => (
            <div key={wi} className="flex flex-col gap-[3px] flex-1">
              {Array.from({ length: 7 }).map((_, di) => (
                <Bone key={di} className="w-full aspect-square rounded-[2px]" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StatsSkeleton() {
  return (
    <div className="rounded-xl border border-line bg-bg-raised col-span-full lg:col-span-1">
      <div className="px-4 pt-4 pb-3 border-b border-line">
        <Bone className="h-3.5 w-10" />
      </div>
      {[1,2,3,4].map((i) => (
        <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-line last:border-0">
          <div>
            <Bone className="h-3 w-28 mb-1.5" />
            <Bone className="h-2.5 w-16" />
          </div>
          <div className="text-right">
            <Bone className="h-4 w-12 mb-1" />
            <Bone className="h-2.5 w-8 ml-auto" />
          </div>
        </div>
      ))}
    </div>
  );
}
