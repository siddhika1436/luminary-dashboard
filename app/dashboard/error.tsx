"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { RefreshCcw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xs w-full rounded-xl border border-line bg-bg-raised p-6 text-center"
      >
        <div className="w-10 h-10 rounded-lg bg-red/10 border border-red/20 flex items-center justify-center mx-auto mb-4">
          <span className="text-red text-base">!</span>
        </div>
        <h2 className="text-[14px] font-semibold text-ink-1 mb-1">Failed to load</h2>
        <p className="text-[12px] text-ink-3 mb-4 leading-relaxed">
          Couldn&apos;t connect to the database. Check your Supabase environment variables.
        </p>
        {error.message && (
          <p className="text-2xs font-mono text-ink-4 bg-bg-overlay border border-line rounded p-2 mb-4 text-left break-all">
            {error.message}
          </p>
        )}
        <button
          onClick={reset}
          className="flex items-center justify-center gap-1.5 w-full h-8 rounded border border-line-strong text-[12px] text-ink-2 hover:bg-bg-overlay transition-colors"
        >
          <RefreshCcw className="w-3 h-3" />
          Retry
        </button>
      </motion.div>
    </div>
  );
}
