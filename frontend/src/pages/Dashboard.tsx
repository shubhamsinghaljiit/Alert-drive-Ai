import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import MetricCard from "@/components/MetricCard";
import StatusBadge from "@/components/StatusBadge";
import { useEffect } from "react";
import { useDetectionStream } from "@/hooks/useDetectionStream";
const alertSound = new Audio("/alert.wav");
alertSound.volume = 1;

import { Eye, Activity, Clock, TrendingUp, Play, Square } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [audioAlert, setAudioAlert] = useState(true);
  const [visualAlert, setVisualAlert] = useState(true);
  const { metrics, events, earHistory } = useDetectionStream(isDetecting);
// Audio + Visual alert trigger
useEffect(() => {
  if (!isDetecting) return;

  if (metrics.status === "drowsy") {
    alertSound.play().catch(() => {});
    document.body.classList.add("alert-flash");
  } else {
    document.body.classList.remove("alert-flash");
  }
}, [metrics.status, isDetecting]);

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Live Drowsiness Detection
          </h1>
          <p className="text-muted-foreground">
            Real-time monitoring dashboard
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: Webcam Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Webcam Card */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Webcam Feed
              </h2>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative overflow-hidden mb-4">
                {/* Live video from backend when detection is ON */}
                {isDetecting && (
                  <img
                    src="http://127.0.0.1:5001/video_feed"
                    alt="Webcam feed"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}

                {/* Soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />

                {/* Placeholder content when detection is OFF */}
                {!isDetecting && (
                  <div className="text-center z-10">
                    <Eye className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Webcam preview will appear here
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      (Click &quot;Start Detection&quot; to begin streaming)
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <Button
                  size="lg"
                  onClick={() => setIsDetecting(!isDetecting)}
                  className="flex-1"
                >
                  {isDetecting ? (
                    <>
                      <Square className="w-4 h-4 mr-2" />
                      Stop Detection
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Start Detection
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* EAR Chart */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Eye Aspect Ratio (EAR) Over Time
              </h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={earHistory}>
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
                    domain={[0, 0.4]}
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
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            {/* Events Log */}
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Real-Time Events Log
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-4 text-sm font-medium text-muted-foreground">
                        Time
                      </th>
                      <th className="text-left py-2 px-4 text-sm font-medium text-muted-foreground">
                        Event
                      </th>
                      <th className="text-left py-2 px-4 text-sm font-medium text-muted-foreground">
                        Severity
                      </th>
                      <th className="text-left py-2 px-4 text-sm font-medium text-muted-foreground">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="text-center py-8 text-muted-foreground"
                        >
                          No events yet. Start detection to see real-time
                          events.
                        </td>
                      </tr>
                    ) : (
                      events.slice(0, 10).map((event) => (
                        <tr key={event.id} className="border-b border-border">
                          <td className="py-2 px-4 text-sm">
                            {event.timestamp.toLocaleTimeString()}
                          </td>
                          <td className="py-2 px-4 text-sm">{event.type}</td>
                          <td className="py-2 px-4">
                            <StatusBadge
                              status={
                                event.severity === "high"
                                  ? "drowsy"
                                  : event.severity === "medium"
                                  ? "slightly-drowsy"
                                  : "alert"
                              }
                              size="sm"
                            />
                          </td>
                          <td className="py-2 px-4 text-sm text-muted-foreground">
                            {event.details}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Right Column: Status & Metrics */}
          <div className="space-y-6">
            {/* Status Card */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Current Status
              </h2>
              <div className="flex items-center justify-center py-6">
                <StatusBadge status={metrics.status} size="lg" />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-4">
                {metrics.status === "alert" && "Driver is alert and attentive"}
                {metrics.status === "slightly-drowsy" &&
                  "Mild drowsiness detected"}
                {metrics.status === "drowsy" &&
                  "High drowsiness - alert triggered!"}
              </p>
            </Card>

            {/* Metrics Cards */}
            <div className="space-y-4">
              <MetricCard
                title="Eye Aspect Ratio"
                value={metrics.ear.toFixed(3)}
                icon={Eye}
              />
              <MetricCard
                title="Blink Rate"
                value={metrics.blinkRate}
                icon={Activity}
                unit="bpm"
              />
              <MetricCard
                title="Eye Closure Duration"
                value={metrics.eyeClosureDuration.toFixed(2)}
                icon={Clock}
                unit="sec"
              />
              <MetricCard
                title="Drowsiness Score"
                value={metrics.drowsinessScore}
                icon={TrendingUp}
                unit="/100"
              />
            </div>

            {/* Alert Settings */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Alert Settings
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="audio-alert" className="text-sm">
                    Audio Alert
                  </Label>
                  <Switch
                    id="audio-alert"
                    checked={audioAlert}
                    onCheckedChange={setAudioAlert}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="visual-alert" className="text-sm">
                    Visual Alert
                  </Label>
                  <Switch
                    id="visual-alert"
                    checked={visualAlert}
                    onCheckedChange={setVisualAlert}
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
