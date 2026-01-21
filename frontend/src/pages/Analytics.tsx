import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import MetricCard from "@/components/MetricCard";
import StatusBadge from "@/components/StatusBadge";
import { Eye, Activity, Clock, AlertTriangle } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type AnalyticsSummary = {
  totalSamples: number;
  avgEar: number;
  avgBlinkRate: number;
  avgClosure: number;
  drowsyEvents: number;
  eyesClosedEvents: number;
};

type HistoryPoint = {
  time: string;
  ear: number;
  status: string;
};

const API_BASE = "http://127.0.0.1:5001";

const Analytics = () => {
  const [summary, setSummary] = useState<AnalyticsSummary>({
    totalSamples: 0,
    avgEar: 0,
    avgBlinkRate: 0,
    avgClosure: 0,
    drowsyEvents: 0,
    eyesClosedEvents: 0,
  });

  const [history, setHistory] = useState<HistoryPoint[]>([]);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        const res = await fetch(`${API_BASE}/analytics`);
        const data = await res.json();
        setSummary(data.summary);
        setHistory(data.history);
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    }

    // initial load
    fetchAnalytics();
    // refresh every 5 seconds
    const interval = setInterval(fetchAnalytics, 5000);

    return () => clearInterval(interval);
  }, []);

  const events = history
    .filter((h) => h.status !== "Alert")
    .slice(-20)
    .reverse();

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Historical overview of driver alertness and drowsiness events.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Summary + Chart */}
          <div className="lg:col-span-2 space-y-6">
            {/* Summary Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Avg EAR"
                value={summary.avgEar.toFixed(3)}
                icon={Eye}
              />
              <MetricCard
                title="Avg Blink Rate"
                value={summary.avgBlinkRate.toFixed(1)}
                icon={Activity}
                unit="bpm"
              />
              <MetricCard
                title="Drowsy Events"
                value={summary.drowsyEvents}
                icon={AlertTriangle}
              />
              <MetricCard
                title="Eyes Closed Events"
                value={summary.eyesClosedEvents}
                icon={Clock}
              />
            </div>

            {/* EAR History Chart */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                EAR History
              </h2>
              {history.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  No analytics yet. Start a detection session from the dashboard
                  to collect data.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={history}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="hsl(var(--border))"
                    />
                    <XAxis
                      dataKey="time"
                      stroke="hsl(var(--muted-foreground))"
                      style={{ fontSize: "12px" }}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      style={{ fontSize: "12px" }}
                      domain={[0, 0.6]}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="ear"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Card>
          </div>

          {/* Right: Events Table */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Drowsiness Events
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-3 text-muted-foreground">
                        Time
                      </th>
                      <th className="text-left py-2 px-3 text-muted-foreground">
                        Status
                      </th>
                      <th className="text-left py-2 px-3 text-muted-foreground">
                        EAR
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.length === 0 ? (
                      <tr>
                        <td
                          colSpan={3}
                          className="py-6 text-center text-muted-foreground"
                        >
                          No drowsiness events recorded yet.
                        </td>
                      </tr>
                    ) : (
                      events.map((e, idx) => (
                        <tr key={idx} className="border-b border-border">
                          <td className="py-2 px-3">{e.time}</td>
                          <td className="py-2 px-3">
                            <StatusBadge
                              status={
                                e.status === "Drowsy"
                                  ? "drowsy"
                                  : "slightly-drowsy"
                              }
                              size="sm"
                            />
                          </td>
                          <td className="py-2 px-3">
                            {e.ear.toFixed(3)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
