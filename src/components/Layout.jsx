import React from "react";
import { motion } from "framer-motion";

export default function Layout({ user, children }) {
  return (
    <div className="min-h-screen metal-gradient text-slate-50 flex flex-col">
      <header className="px-4 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-sky-400 flex items-center justify-center text-slate-950 text-xs font-black shadow-lg shadow-amber-400/40">
            SB
          </div>
          <div>
            <h1 className="text-sm md:text-base font-semibold tracking-tight">
              ScrapBIDx
            </h1>
            <p className="text-[10px] text-slate-300">
              Smart Scrap Bidding for Yards & Dealers
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-right"
        >
          <p className="text-[11px] text-slate-300">Logged in as</p>
          <p className="text-xs font-semibold text-amber-300">
            {user?.name || "Dealer"}
          </p>
        </motion.div>
      </header>

      <main className="flex-1 px-4 md:px-10 pb-10">
        {children}
      </main>

      <footer className="px-4 md:px-10 py-4 border-t border-white/10 bg-slate-950/60 text-[10px] text-slate-400">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <p className="font-semibold text-slate-200 text-xs">
              ScrapBIDx Recycling Private Limited
            </p>
            <p>We buy & bid for unsold scrap at the right market price.</p>
            <p>GST / License No: TN-REC-2025-09-001</p>
          </div>
          <div className="text-right">
            <p>Contact: +91-98765-43210</p>
            <p>Yard Office: Guindy – Chennai, Tamil Nadu, India</p>
            <p>Email: support@scrapbidx.in</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
