import { BACKEND_URL } from "@/config";

export async function getMetrics() {
  try {
    const res = await fetch(`${BACKEND_URL}/metrics`);
    if (!res.ok) throw new Error("Failed to fetch metrics");
    return await res.json();
  } catch (error) {
    console.error("Error fetching metrics:", error);
    return {
      ear: 0,
      blinkRate: 0,
      eyeClosureDuration: 0,
      status: "No connection",
    };
  }
}
