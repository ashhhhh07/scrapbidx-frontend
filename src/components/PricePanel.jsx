import React, { useState } from "react";
import { motion } from "framer-motion";
import { fetchPrice, submitBid } from "../api";

export default function PricePanel({ selectedMetal }) {
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("kg");
  const [loading, setLoading] = useState(false);
  const [quote, setQuote] = useState(null);
  const [message, setMessage] = useState("");

  const handleGetPrice = async () => {
    if (!weight || isNaN(weight) || Number(weight) <= 0) {
      setMessage("Please enter a valid, positive number for weight.");
      return;
    }
    if (!selectedMetal) {
      setMessage("Please select a scrap category first.");
      return;
    }
    setMessage("");
    setLoading(true);
    setQuote(null);
    try {
      const weightKg =
        unit === "kg" ? Number(weight) : Number(weight) * 1000;
      const data = await fetchPrice(selectedMetal.key, weightKg);
      setQuote({ ...data, weightKg });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitBid = async () => {
    if (!quote) {
      setMessage("Please calculate a price before submitting a bid.");
      return;
    }
    setLoading(true);
    try {
      const res = await submitBid({
        metal: selectedMetal.key,
        weightKg: quote.weightKg,
        offeredPrice: quote.total,
      });
      setMessage(res.message || "Bid submitted successfully.");
    } finally {
      setLoading(false);
    }
  };

  const displayWeight =
    unit === "kg"
      ? weight || "0"
      : weight || "0";

  const weightLabel =
    unit === "kg"
      ? "kg (≤ 999 kg)"
      : "tons (≥ 1 ton = 1000 kg)";

  return (
    <motion.div
      className="glass-card mt-6 p-5"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-sm font-semibold mb-3 flex items-center gap-2">
        <span className="inline-block w-1.5 h-5 bg-amber-400 rounded-full" />
        Live Price & Bid Calculator
      </h2>

      <div className="grid md:grid-cols-[2fr,1.5fr] gap-4 items-start">
        <div className="space-y-3">
          <div className="text-xs text-slate-300">
            Selected Scrap:{" "}
            <span className="font-semibold text-amber-300">
              {selectedMetal ? selectedMetal.label : "None"}
            </span>
          </div>
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <label className="block text-[11px] text-slate-300 mb-1">
                Weight ({weightLabel})
              </label>
              <input
                type="number"
                value={weight}
                min="0"
                step="0.01"
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-900/70 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                placeholder="Enter weight"
              />
            </div>
            <div className="w-28">
              <label className="block text-[11px] text-slate-300 mb-1">
                Unit
              </label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full px-2 py-2 rounded-lg bg-slate-900/70 border border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <option value="kg">Kg (≤ 999)</option>
                <option value="ton">Ton (≥ 1)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGetPrice}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-semibold shadow shadow-amber-500/40 hover:from-amber-300 hover:to-orange-400 transition"
          >
            {loading ? "Calculating..." : "Get Live Price (INR)"}
          </button>

          {message && (
            <p className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-400/40 rounded-md px-3 py-2">
              {message}
            </p>
          )}
        </div>

        <div className="bg-slate-900/60 border border-white/10 rounded-xl p-4 text-xs space-y-2">
          <p className="text-slate-400">
            Live quote summary for your selected scrap.
          </p>
          {quote ? (
            <>
              <div className="flex justify-between">
                <span>Weight (kg)</span>
                <span className="font-mono">{quote.weightKg.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Rate / Kg</span>
                <span className="font-mono">
                  ₹ {quote.perKg?.toFixed(2) || "—"}
                </span>
              </div>
              <div className="flex justify-between text-amber-300 font-semibold pt-1 border-t border-white/10 mt-1">
                <span>Estimated Amount</span>
                <span className="font-mono">
                  ₹ {quote.total?.toFixed(2) || "—"}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 mt-1">
                Source: {quote.source === "fallback" ? "Demo / Offline rate" : "Backend API"}
              </p>
              <button
                type="button"
                onClick={handleSubmitBid}
                disabled={loading}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-emerald-500 text-slate-950 text-[11px] font-semibold hover:bg-emerald-400 transition"
              >
                {loading ? "Submitting..." : "Submit Bid / Sell Scrap"}
              </button>
            </>
          ) : (
            <p className="text-[11px] text-slate-400 italic">
              Enter a weight and click{" "}
              <span className="text-amber-300">Get Live Price</span> to view
              the quote.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
