"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  BookOpen,
  BarChart3,
  Trophy,
  Settings,
  ArrowUp,
  CornerDownLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const COMMANDS = [
  { icon: BookOpen, label: "Go to Courses",     shortcut: "G C", category: "Navigate" },
  { icon: BarChart3, label: "Go to Analytics",  shortcut: "G A", category: "Navigate" },
  { icon: Trophy,    label: "Go to Achievements",shortcut: "G T", category: "Navigate" },
  { icon: Settings,  label: "Open Settings",    shortcut: "G S", category: "Navigate" },
  { icon: BookOpen,  label: "Resume last lesson",shortcut: "R",  category: "Actions"  },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = COMMANDS.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setSelected(0);
      }
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown") setSelected((v) => Math.min(v + 1, filtered.length - 1));
      if (e.key === "ArrowUp") setSelected((v) => Math.max(v - 1, 0));
      if (e.key === "Enter") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered.length]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  useEffect(() => { setSelected(0); }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={() => setOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="fixed left-1/2 top-[18%] z-50 w-full max-w-sm -translate-x-1/2 rounded-xl border border-line-strong bg-bg-overlay overflow-hidden"
            style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.6)" }}
          >
            {/* Input */}
            <div className="flex items-center gap-2.5 px-3.5 h-11 border-b border-line">
              <Search className="w-3.5 h-3.5 text-ink-3 flex-shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or jump to..."
                className="flex-1 bg-transparent text-[13px] text-ink-1 placeholder:text-ink-3 outline-none"
              />
            </div>

            {/* Results */}
            <ul className="py-1 max-h-64 overflow-y-auto">
              {filtered.length === 0 ? (
                <li className="px-3.5 py-4 text-center text-[12px] text-ink-3">
                  No results for &ldquo;{query}&rdquo;
                </li>
              ) : (
                filtered.map((cmd, i) => (
                  <li key={cmd.label}>
                    <button
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setSelected(i)}
                      className={cn(
                        "w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors",
                        selected === i ? "bg-bg-subtle" : "hover:bg-bg-raised"
                      )}
                    >
                      <cmd.icon className="w-3.5 h-3.5 text-ink-3 flex-shrink-0" strokeWidth={1.75} />
                      <span className="flex-1 text-[13px] text-ink-1">{cmd.label}</span>
                      <span className="text-2xs text-ink-4 font-mono">{cmd.shortcut}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>

            {/* Footer */}
            <div className="flex items-center gap-3 px-3.5 py-2 border-t border-line">
              <span className="flex items-center gap-1 text-2xs text-ink-4">
                <ArrowUp className="w-2.5 h-2.5" />↓ navigate
              </span>
              <span className="flex items-center gap-1 text-2xs text-ink-4">
                <CornerDownLeft className="w-2.5 h-2.5" /> select
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
