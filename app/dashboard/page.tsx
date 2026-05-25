import { Suspense } from "react";
import { getCourses } from "@/lib/data";
import { BentoGrid } from "@/components/ui/BentoGrid";
import { HeroTile } from "@/components/cards/HeroTile";
import { CoursesGrid } from "@/components/cards/CoursesGrid";
import { ActivityTile } from "@/components/cards/ActivityTile";
import { StatsTile } from "@/components/cards/StatsTile";
import { CourseCardSkeleton, ActivitySkeleton, StatsSkeleton } from "@/components/ui/Skeleton";

function Divider({ label }: { label: string }) {
  return (
    <div className="col-span-full flex items-center gap-3 mt-3" role="presentation">
      <span className="text-label whitespace-nowrap">{label}</span>
      <div className="flex-1 h-px bg-line" aria-hidden="true" />
    </div>
  );
}

// Server Component — fetches on the server, zero client waterfall
async function CoursesSection() {
  const courses = await getCourses();
  return <CoursesGrid initialCourses={courses} />;
}

export default function DashboardPage() {
  return (
    <BentoGrid>
      <HeroTile streak={12} studyHours={47} completedLessons={38} />
      <StatsTile />

      <Divider label="Courses" />
      <Suspense fallback={<>{[1,2,3,4].map(i => <CourseCardSkeleton key={i} />)}</>}>
        <CoursesSection />
      </Suspense>

      <Divider label="Activity" />
      <Suspense fallback={<ActivitySkeleton />}>
        <ActivityTile />
      </Suspense>
    </BentoGrid>
  );
}
