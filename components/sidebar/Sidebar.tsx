"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses",   label: "Courses",   icon: BookOpen },
  { id: "progress",  label: "Progress",  icon: Trophy },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings",  label: "Settings",  icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("dashboard");

  return (
    <motion.nav
      animate={{ width: collapsed ? 52 : 200 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className="relative hidden lg:flex flex-col h-screen bg-bg-raised border-r border-line flex-shrink-0 overflow-hidden"
      aria-label="Main navigation"
    >
      {/* Wordmark */}
      <div className="flex items-center gap-2.5 px-3.5 h-12 border-b border-line flex-shrink-0">
        <div className="w-6 h-6 rounded-sm bg-blue flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-3.5 h-3.5 text-white" strokeWidth={2} />
        </div>
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.span
              key="wordmark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="text-[13px] font-semibold text-ink-1 tracking-[-0.01em] whitespace-nowrap"
            >
              Luminary
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <ul className="flex flex-col gap-0.5 p-2 flex-1 mt-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-2.5 px-2.5 py-2 rounded text-[13px] transition-colors duration-100",
                  isActive
                    ? "text-ink-1"
                    : "text-ink-3 hover:text-ink-2 hover:bg-bg-overlay"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-bg-overlay rounded"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-4 h-4 flex-shrink-0 relative z-10",
                    isActive ? "text-blue" : "text-ink-3"
                  )}
                  strokeWidth={isActive ? 2 : 1.75}
                />
                <AnimatePresence initial={false}>
                  {!collapsed && (
                    <motion.span
                      key="label"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12 }}
                      className="relative z-10 whitespace-nowrap font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ul>

      {/* User row */}
      <div className="p-2 border-t border-line">
        <div className="flex items-center gap-2.5 px-2.5 py-2">
          <div className="w-6 h-6 rounded-full bg-bg-subtle border border-line-strong flex items-center justify-center text-[11px] font-semibold text-ink-2 flex-shrink-0">
            S
          </div>
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                key="user"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[12px] font-medium text-ink-2 truncate leading-none">Siddhika</p>
                <p className="text-2xs text-ink-3 truncate mt-0.5">Pro</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-3 -right-3 w-6 h-6 rounded-full bg-bg-overlay border border-line flex items-center justify-center text-ink-3 hover:text-ink-2 hover:bg-bg-subtle transition-colors z-10"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed
          ? <PanelLeftOpen className="w-3 h-3" />
          : <PanelLeftClose className="w-3 h-3" />
        }
      </button>
    </motion.nav>
  );
}

/* Mobile bottom navigation */
export function MobileNav() {
  const [active, setActive] = useState("dashboard");
  const items = NAV.slice(0, 4);

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-raised/95 backdrop-blur-md border-t border-line"
      aria-label="Mobile navigation"
    >
      <ul className="flex items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <li key={item.id} className="flex-1">
              <button
                onClick={() => setActive(item.id)}
                className="relative w-full flex flex-col items-center gap-1 py-3"
                aria-current={isActive ? "page" : undefined}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-blue" : "text-ink-3"
                  )}
                  strokeWidth={isActive ? 2 : 1.75}
                />
                <span
                  className={cn(
                    "text-2xs font-medium transition-colors",
                    isActive ? "text-ink-2" : "text-ink-3"
                  )}
                >
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="mobile-pill"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-blue"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
