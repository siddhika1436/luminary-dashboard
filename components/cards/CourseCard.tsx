"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { Course } from "@/types";
import { fadeUpVariants } from "@/lib/animations";
import { cn } from "@/lib/utils";

// Each course gets ONE accent, derived from icon — not a different color per card
const ICON_ACCENT: Record<string, string> = {
  Code2:    "text-blue",
  BookOpen: "text-ink-2",
  Brain:    "text-blue",
  Layers:   "text-ink-2",
  Terminal: "text-blue",
  Globe:    "text-ink-2",
  Database: "text-blue",
  Cpu:      "text-ink-2",
  Atom:     "text-blue",
  Zap:      "text-amber",
};

function getIcon(name: string): React.ElementType {
  const I = (LucideIcons as Record<string, unknown>)[name];
  return (typeof I === "function" || typeof I === "object") && I !== null
    ? (I as React.ElementType)
    : LucideIcons.BookOpen;
}

// Progress bar — only animates when in view
function Bar({ progress }: { progress: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-16px" });

  return (
    <div ref={ref} className="h-[3px] bg-bg-subtle rounded-full overflow-hidden">
      <motion.div
        className="h-full bg-blue rounded-full"
        initial={{ scaleX: 0, originX: 0 }}
        animate={inView ? { scaleX: progress / 100 } : { scaleX: 0 }}
        transition={{ type: "spring", stiffness: 55, damping: 18, delay: 0.15 }}
      />
    </div>
  );
}

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const [hovered, setHovered] = useState(false);
  const Icon = getIcon(course.icon_name);
  const iconColor = ICON_ACCENT[course.icon_name] ?? "text-ink-2";
  const isComplete = course.progress >= 100;

  // Human detail: show minutes left, not just a percentage
  const minsLeft = Math.round((100 - course.progress) * 0.9);

  return (
    <motion.article
      variants={fadeUpVariants}
      whileHover={{ scale: 1.012, y: -1 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className={cn(
        "noise relative rounded-xl bg-bg-raised border transition-[border-color,box-shadow] duration-200 overflow-hidden cursor-pointer",
        hovered ? "border-line-strong shadow-card-hover" : "border-line shadow-card"
      )}
    >
      <div className="p-4">
        {/* Icon + completion badge */}
        <div className="flex items-start justify-between mb-3.5">
          <div className="w-8 h-8 rounded bg-bg-overlay border border-line flex items-center justify-center">
            <Icon className={cn("w-4 h-4", iconColor)} strokeWidth={1.75} />
          </div>
          {isComplete && (
            <span className="text-2xs font-medium text-green bg-green/10 border border-green/20 px-1.5 py-0.5 rounded-full">
              Done
            </span>
          )}
        </div>

        {/* Title — one line, truncated cleanly */}
        <h3 className="text-[13px] font-medium text-ink-1 leading-snug mb-0.5 line-clamp-2">
          {course.title}
        </h3>

        {/* Human detail below title */}
        {!isComplete && (
          <p className="text-2xs text-ink-3 mb-3.5 tabular">
            ~{minsLeft} min left
          </p>
        )}
        {isComplete && <p className="text-2xs text-ink-3 mb-3.5">All done</p>}

        {/* Progress */}
        <Bar progress={course.progress} />

        <div className="flex items-center justify-between mt-2">
          <span className="text-2xs text-ink-3 tabular">{course.progress}%</span>
          {/* Subtle dot trail */}
          <div className="flex gap-0.5">
            {[0, 25, 50, 75].map((threshold) => (
              <div
                key={threshold}
                className={cn(
                  "w-1 h-1 rounded-full transition-colors duration-300",
                  course.progress > threshold ? "bg-blue" : "bg-bg-subtle"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
