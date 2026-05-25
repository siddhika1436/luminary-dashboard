"use client";

import { motion } from "framer-motion";
import { Bell, Search } from "lucide-react";

export function TopBar() {
  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true })
    );
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-between px-4 lg:px-5 h-12 border-b border-line bg-bg-raised/80 backdrop-blur-sm sticky top-0 z-40 flex-shrink-0"
    >
      {/* Left — breadcrumb on desktop, wordmark on mobile */}
      <div className="flex items-center gap-2 text-[13px]">
        <span className="text-ink-3 hidden lg:inline">Dashboard</span>
        <span className="text-ink-4 hidden lg:inline">/</span>
        <span className="text-ink-2 font-medium">Overview</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={openCommandPalette}
          className="hidden sm:flex items-center gap-2 h-7 px-2.5 rounded bg-bg-overlay border border-line text-ink-3 hover:text-ink-2 hover:border-line-strong transition-colors text-[12px]"
          aria-label="Open command palette (⌘K)"
        >
          <Search className="w-3 h-3" />
          <span>Search</span>
          <kbd className="ml-0.5 text-2xs text-ink-4 font-mono">⌘K</kbd>
        </button>

        <button
          className="relative w-7 h-7 flex items-center justify-center rounded bg-bg-overlay border border-line text-ink-3 hover:text-ink-2 hover:border-line-strong transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-blue" />
        </button>

        <div
          className="w-7 h-7 rounded-full bg-bg-subtle border border-line-strong flex items-center justify-center text-[11px] font-semibold text-ink-2 cursor-pointer hover:border-blue/40 transition-colors"
          role="button"
          tabIndex={0}
          aria-label="User menu"
        >
          S
        </div>
      </div>
    </motion.header>
  );
}
