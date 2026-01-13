import React, { useState } from "react";
import { motion } from "framer-motion";
import LoginScreen from "./components/LoginScreen";
import Layout from "./components/Layout";
import MetalSelector from "./components/MetalSelector";
import PricePanel from "./components/PricePanel";

export default function App() {
  const [user, setUser] = useState(null);
  const [selectedMetal, setSelectedMetal] = useState(null);

  if (!user) {
    return <LoginScreen onLogin={setUser} />;
  }

  return (
    <Layout user={user}>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-5 mb-6"
      >
        <h2 className="text-sm md:text-base font-semibold mb-1">
          Welcome to ScrapBIDx Bidding Console
        </h2>
        <p className="text-[11px] text-slate-300 max-w-3xl">
          We help dealers and yards get the{" "}
          <span className="text-amber-300 font-semibold">right price in INR</span>{" "}
          for Aluminium, Copper, Stainless Steel and E‑Waste. Choose your scrap,
          enter the weight (kg or tons), and instantly view the live estimate.
          You can also submit a bid / selling request directly from this panel.
        </p>
      </motion.section>

      <MetalSelector
        selected={selectedMetal}
        onSelect={setSelectedMetal}
      />

      <PricePanel selectedMetal={selectedMetal} />
    </Layout>
  );
}
