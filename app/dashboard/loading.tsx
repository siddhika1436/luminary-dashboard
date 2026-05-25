import {
  HeroSkeleton,
  CourseCardSkeleton,
  ActivitySkeleton,
  StatsSkeleton,
} from "@/components/ui/Skeleton";

function Divider({ label }: { label: string }) {
  return (
    <div className="col-span-full flex items-center gap-3 mt-3">
      <span className="text-label whitespace-nowrap">{label}</span>
      <div className="flex-1 h-px bg-line" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-min">
      <HeroSkeleton />
      <StatsSkeleton />
      <Divider label="Courses" />
      {[1,2,3,4].map(i => <CourseCardSkeleton key={i} />)}
      <Divider label="Activity" />
      <ActivitySkeleton />
    </div>
  );
}
