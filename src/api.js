import axios from "axios";

const api = axios.create({
  baseURL: "https://scrapbidx-backend.onrender.com",
  timeout: 10000,
});

export async function login(email, password) {
  try {
    const res = await api.post("/auth/login", { email, password });
    return res.data;
  } catch (err) {
    console.error("Login failed, using demo mode:", err?.response?.data || err.message);
    // Fallback demo user
    return { token: "demo-token", user: { name: "Demo Dealer" } };
  }
}

const FALLBACK_PRICES = {
  aluminium: 190,
  copper: 720,
  "stainless-steel": 160,
  "e-waste": 55,
};

export async function fetchPrice(metalKey, weightKg) {
  try {
    const res = await api.post("/scrap/price", { metal: metalKey, weightKg });
    return res.data;
  } catch (err) {
    console.warn("Price API unavailable, using fallback:", err?.response?.data || err.message);
    const perKg = FALLBACK_PRICES[metalKey] || 100;
    return {
      perKg,
      currency: "INR",
      total: perKg * weightKg,
      source: "fallback",
    };
  }
}

export async function submitBid(payload) {
  try {
    const res = await api.post("/scrap/bid", payload);
    return res.data;
  } catch (err) {
    console.warn("Bid API unavailable, simulating success:", err?.response?.data || err.message);
    return {
      success: true,
      message: "Bid captured in demo mode. Backend will be wired later.",
    };
  }
}
