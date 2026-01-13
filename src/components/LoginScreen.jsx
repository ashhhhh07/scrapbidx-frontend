import React, { useState } from "react";
import { motion } from "framer-motion";
import { login } from "../api";

const floatingMetal = {
  animate: {
    y: [0, -15, 0],
    rotate: [0, 8, -6, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await login(email, password);
      onLogin(data.user || { name: "Dealer" });
    } catch (err) {
      setError("Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen metal-gradient flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,#1e293b_0,transparent_55%),radial-gradient(circle_at_100%_0,#0f172a_0,transparent_55%)] pointer-events-none" />

      {/* Floating metal orbs */}
      <motion.div
        className="w-32 h-32 rounded-full bg-gradient-to-tr from-orange-500/70 to-yellow-300/60 blur-sm absolute -left-10 top-24"
        variants={floatingMetal}
        animate="animate"
      />
      <motion.div
        className="w-40 h-40 rounded-full bg-gradient-to-tr from-sky-500/60 to-emerald-400/50 blur-sm absolute -right-10 bottom-24"
        variants={floatingMetal}
        animate="animate"
        transition={{ delay: 0.8 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-card max-w-md w-full p-8 relative z-10"
      >
        <motion.h1
          className="text-3xl font-bold mb-2 bg-gradient-to-r from-orange-400 to-sky-300 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          ScrapBIDx Login
        </motion.h1>
        <p className="text-slate-300 mb-6 text-sm">
          Login to access live scrap bidding, metal prices, and instant quote engine.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-left">
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Email / Dealer ID
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              placeholder="you@yard.com"
            />
          </div>
          <div className="text-left">
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/60 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-xs text-red-400 bg-red-950/40 border border-red-500/30 rounded-md px-3 py-2">
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-amber-400 text-slate-950 font-semibold text-sm py-2.5 shadow-lg shadow-orange-500/30 hover:from-orange-400 hover:to-amber-300 transition"
          >
            {loading ? "Signing you in..." : "Login & Start Bidding"}
          </button>

          <p className="text-[10px] text-slate-400 mt-2">
            * If backend is offline, demo mode will auto-login you with a test dealer profile.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
