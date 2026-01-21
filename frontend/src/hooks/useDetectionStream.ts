import { useEffect, useState } from "react";

// Allowed status values for StatusBadge
export type StatusType = "alert" | "slightly-drowsy" | "drowsy";

export interface DetectionMetrics {
  ear: number;
  blinkRate: number;
  eyeClosureDuration: number;
  drowsinessScore: number;
  status: StatusType;
}

export function useDetectionStream(
  isDetecting: boolean
): { metrics: DetectionMetrics; events: any[]; earHistory: any[] } {
  const [metrics, setMetrics] = useState<DetectionMetrics>({
    ear: 0,
    blinkRate: 0,
    eyeClosureDuration: 0,
    drowsinessScore: 0,
    status: "alert",
  });

  const [earHistory, setEarHistory] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (!isDetecting) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://127.0.0.1:5001/metrics");
        const data = await res.json();

        // Normalize backend status → union type for StatusBadge
        const mappedStatus: StatusType =
          data.status === "Drowsy"
            ? "drowsy"
            : data.status === "Eyes closed"
            ? "slightly-drowsy"
            : "alert"; // includes "No face" or anything else

        const updated: DetectionMetrics = {
          ear: data.ear ?? 0,
          blinkRate: data.blinkRate ?? 0,
          eyeClosureDuration: data.eyeClosureDuration ?? 0,
          drowsinessScore: Math.min(Math.round((1 - (data.ear ?? 0)) * 100), 100),
          status: mappedStatus,
        };

        setMetrics(updated);

        // EAR history for chart
        setEarHistory((prev) => [
          ...prev.slice(-40),
          { time: new Date().toLocaleTimeString(), value: updated.ear },
        ]);

        // Events log
        if (updated.status !== "alert") {
          setEvents((prev) => [
            {
              id: Date.now(),
              timestamp: new Date(),
              type:
                updated.status === "drowsy"
                  ? "Drowsiness Detected"
                  : "Eyes Closed",
              severity: updated.status === "drowsy" ? "high" : "medium",
              details: `EAR: ${updated.ear}`,
            },
            ...prev,
          ]);
        }
      } catch (err) {
        console.error(err);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [isDetecting]);

  return { metrics, events, earHistory };
}
