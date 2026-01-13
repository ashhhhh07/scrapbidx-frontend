import React from "react";
import { motion } from "framer-motion";

const metalConfigs = [
  {
    key: "aluminium",
    label: "Aluminium",
    desc: "Clean sheets, extrusions, castings & mixed profiles.",
    accent: "from-sky-400/70 to-cyan-300/80",
  },
  {
    key: "copper",
    label: "Copper",
    desc: "Bright copper, cables, coils & insulated wiring.",
    accent: "from-orange-400/80 to-red-400/80",
  },
  {
    key: "stainless-steel",
    label: "Stainless Steel",
    desc: "SS 304/316 scrap, turnings & mixed steel.",
    accent: "from-slate-300/80 to-slate-100/70",
  },
  {
    key: "e-waste",
    label: "E‑Waste",
    desc: "Boards, CPUs, connectors & mixed electronics.",
    accent: "from-emerald-400/80 to-lime-300/80",
  },
];

const cardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: 0.15 * i, duration: 0.45, ease: "easeOut" },
  }),
};

export default function MetalSelector({ selected, onSelect }) {
  return (
    <div className="grid md:grid-cols-4 gap-4 mt-4">
      {metalConfigs.map((metal, index) => (
        <motion.button
          key={metal.key}
          custom={index}
          variants={cardVariants}
          initial="initial"
          animate="animate"
          onClick={() => onSelect(metal)}
          className={`relative overflow-hidden rounded-2xl border text-left p-4 group transition ${
            selected?.key === metal.key
              ? "border-amber-400/80 bg-white/5"
              : "border-white/10 bg-white/5 hover:border-amber-300/60 hover:bg-white/10"
          }`}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${metal.accent} opacity-0 group-hover:opacity-30 transition`}
          />
          <div className="relative z-10">
            <h3 className="font-semibold text-sm flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-amber-400 shadow shadow-amber-400/60" />
              {metal.label}
            </h3>
            <p className="text-[11px] text-slate-300 mt-1 leading-snug">
              {metal.desc}
            </p>
            <p className="text-[10px] text-slate-400 mt-2 italic">
              Tap to view live price and start bidding.
            </p>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
