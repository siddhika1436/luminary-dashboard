"use client";

import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/animations";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { TrendingUp } from "lucide-react";

// Real stats feel like they have context, not just big numbers
const STATS = [
  { label: "Completion rate",  value: 84, suffix: "%",   delta: "+6",  note: "vs last month" },
  { label: "Hours this week",  value: 12, suffix: "h",   delta: "+2",  note: "vs last week"  },
  { label: "XP earned",        value: 2840, suffix: "",  delta: "+340", note: "this month"    },
  { label: "Certificates",     value: 3,  suffix: "",    delta: "+1",  note: "total"         },
];

export function StatsTile() {
  return (
    <motion.article
      variants={fadeUpVariants}
      className="noise rounded-xl border border-line bg-bg-raised shadow-card col-span-full lg:col-span-1"
    >
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-line">
        <h2 className="text-[13px] font-medium text-ink-2">Stats</h2>
        <div className="flex items-center gap-1 text-green">
          <TrendingUp className="w-3 h-3" strokeWidth={2} />
          <span className="text-2xs font-medium">Up overall</span>
        </div>
      </div>

      <ul className="divide-y divide-line">
        {STATS.map((s, i) => (
          <motion.li
            key={s.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.06 }}
            className="flex items-center justify-between px-4 py-3"
          >
            <div>
              <p className="text-[12px] text-ink-3">{s.label}</p>
              <p className="text-2xs text-ink-4 mt-0.5">{s.note}</p>
            </div>
            <div className="text-right">
              <p className="text-[14px] font-semibold text-ink-1 tabular flex items-baseline justify-end gap-0.5">
                <AnimatedCounter value={s.value} duration={900} />
                <span className="text-[12px] text-ink-3">{s.suffix}</span>
              </p>
              <p className="text-2xs text-green mt-0.5">{s.delta}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.article>
  );
}
