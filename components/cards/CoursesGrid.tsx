"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Course } from "@/types";
import { CourseCard } from "./CourseCard";
import { supabase } from "@/lib/supabase";

interface CoursesGridProps {
  initialCourses: Course[];
}

export function CoursesGrid({ initialCourses }: CoursesGridProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  // Real-time subscription — updates cards live without refresh
  useEffect(() => {
    const channel = supabase
      .channel("courses-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "courses" },
        (payload) => {
          if (payload.eventType === "UPDATE") {
            setCourses((prev) =>
              prev.map((c) =>
                c.id === (payload.new as Course).id ? (payload.new as Course) : c
              )
            );
          }
          if (payload.eventType === "INSERT") {
            setCourses((prev) => [...prev, payload.new as Course]);
          }
          if (payload.eventType === "DELETE") {
            setCourses((prev) =>
              prev.filter((c) => c.id !== (payload.old as Course).id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <AnimatePresence mode="popLayout">
      {courses.map((course) => (
        <motion.div
          key={course.id}
          layout
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <CourseCard course={course} />
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
