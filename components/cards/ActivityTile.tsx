"use client";

import { motion } from "framer-motion";
import { fadeUpVariants } from "@/lib/animations";
import { generateActivityData } from "@/lib/utils";

// 4 levels — not 6. Fewer = more intentional
const LEVELS = [
  "bg-bg-subtle",
  "bg-blue/25",
  "bg-blue/50",
  "bg-blue/80",
  "bg-blue",
];

function level(count: number) {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 6) return 3;
  return 4;
}

export function ActivityTile() {
  const data = generateActivityData(); // 84 days
  const weeks: typeof data[] = [];
  for (let i = 0; i < data.length; i += 7) weeks.push(data.slice(i, i + 7));

  const total = data.reduce((s, d) => s + d.count, 0);
  const active = data.filter((d) => d.count > 0).length;
  const longest = (() => {
    let cur = 0, best = 0;
    data.forEach((d) => { cur = d.count > 0 ? cur + 1 : 0; best = Math.max(best, cur); });
    return best;
  })();

  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  // Label weeks with month initials
  const monthLabels = weeks.map((w) => {
    const d = new Date(w[0].date);
    return d.getDate() <= 7 ? MONTHS[d.getMonth()] : null;
  });

  return (
    <motion.article
      variants={fadeUpVariants}
      className="noise rounded-xl border border-line bg-bg-raised shadow-card col-span-full lg:col-span-1"
    >
      <div className="px-4 pt-4 pb-3 border-b border-line">
        <h2 className="text-[13px] font-medium text-ink-2">Activity</h2>
        <p className="text-2xs text-ink-3 mt-0.5">Last 12 weeks</p>
      </div>

      <div className="px-4 py-4">
        {/* Month labels */}
        <div className="flex gap-[3px] mb-1 ml-0">
          {weeks.map((_, i) => (
            <div key={i} className="flex-1 text-center">
              {monthLabels[i] && (
                <span className="text-[9px] text-ink-4">{monthLabels[i]}</span>
              )}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px] flex-1">
              {week.map((day, di) => (
                <motion.div
                  key={day.date}
                  title={`${day.date}: ${day.count} sessions`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (wi * 7 + di) * 0.003 }}
                  className={`w-full aspect-square rounded-[2px] ${LEVELS[level(day.count)]} hover:ring-1 hover:ring-blue/40 transition-shadow cursor-default`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Summary row — three numbers, plain */}
        <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-line">
          <div>
            <p className="text-[15px] font-semibold text-ink-1 tabular">{total}</p>
            <p className="text-2xs text-ink-3 mt-0.5">Sessions</p>
          </div>
          <div>
            <p className="text-[15px] font-semibold text-ink-1 tabular">{active}</p>
            <p className="text-2xs text-ink-3 mt-0.5">Active days</p>
          </div>
          <div>
            <p className="text-[15px] font-semibold text-ink-1 tabular">{longest}</p>
            <p className="text-2xs text-ink-3 mt-0.5">Best streak</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
