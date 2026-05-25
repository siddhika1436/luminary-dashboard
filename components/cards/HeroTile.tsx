"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { fadeUpVariants } from "@/lib/animations";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface HeroTileProps {
  streak?: number;
  studyHours?: number;
  completedLessons?: number;
}

export function HeroTile({
  streak = 12,
  studyHours = 47,
  completedLessons = 38,
}: HeroTileProps) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";

  // What's next — feels like real product copy, not AI filler
  const nextLesson = "Advanced TypeScript Patterns";
  const todayGoal = 2;
  const todayDone = 0;

  return (
    <motion.article
      variants={fadeUpVariants}
      className="noise relative col-span-full lg:col-span-2 rounded-xl overflow-hidden bg-bg-raised border border-line shadow-card"
    >
      {/* Very subtle directional gradient — not a rainbow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue/[0.04] via-transparent to-transparent pointer-events-none" />

      <div className="relative p-5 lg:p-6">
        {/* Top row — greeting + streak */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="text-label mb-1">{greeting}</p>
            <h1 className="text-xl font-semibold text-ink-1 tracking-[-0.02em]">
              Hey Siddhika.
            </h1>
          </div>

          {/* Streak — single accent, not a pill farm */}
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-amber-dim border border-amber/20">
            <Flame className="w-3.5 h-3.5 text-amber" strokeWidth={2} />
            <span className="text-[13px] font-semibold text-amber tabular">
              {streak}d
            </span>
          </div>
        </div>

        {/* Today's focus — concrete, not generic */}
        <div className="mb-5 p-3.5 rounded bg-bg-overlay border border-line">
          <p className="text-2xs text-ink-3 mb-1.5">Up next</p>
          <p className="text-[13px] font-medium text-ink-1 truncate">{nextLesson}</p>
          <p className="text-2xs text-ink-3 mt-1">Lesson 4 · ~18 min</p>
        </div>

        {/* Stats row — small, secondary, not the hero */}
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Study hours" value={studyHours} />
          <Stat label="Completed" value={completedLessons} suffix=" lessons" />
          <Stat label="Today" value={todayDone} suffix={`/${todayGoal}`} />
        </div>
      </div>

      {/* Left edge accent — single color, very subtle */}
      <div className="absolute top-4 bottom-4 left-0 w-px bg-blue/30" />
    </motion.article>
  );
}

function Stat({
  label,
  value,
  suffix = "",
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline gap-0.5">
        <AnimatedCounter value={value} className="text-lg font-semibold text-ink-1 tabular" />
        {suffix && <span className="text-[12px] text-ink-3">{suffix}</span>}
      </div>
      <p className="text-2xs text-ink-3 mt-0.5">{label}</p>
    </div>
  );
}
