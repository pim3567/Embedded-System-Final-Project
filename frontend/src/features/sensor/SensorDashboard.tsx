"use client";

import Link from "next/link";
import { useSensorSocket } from "@/hooks/useSensorSocket";
import type { SensorPayload } from "@/types/sensor";
import { SensorCard } from "./SensorCard";
import { SensorDataViewer } from "./SensorDataViewer";

export default function SensorDashboard() {
  const { status, error, sensorData } = useSensorSocket();
  const payload =
    typeof sensorData === "object" && sensorData !== null
      ? (sensorData as SensorPayload)
      : null;

  return (
    <main className="shell sensor-shell">
      <header className="page-header">
        <h1 className="page-title">Sensor Dashboard</h1>
        <Link className="button" href="/">Home</Link>
      </header>

      <section className="connection-panel">
        <div>
          <span className="stat-label">Socket Status</span>
          <strong className={`connection-status ${status}`}>{status}</strong>
        </div>
        {error && <p className="connection-error">{error}</p>}
      </section>

      <section className="sensor-grid" aria-label="Known sensor values">
        <SensorCard label="Joystick X" value={payload?.x ?? payload?.joy_x} />
        <SensorCard label="Joystick Y" value={payload?.y ?? payload?.joy_y} />
        <SensorCard label="Board Button (Hint)" value={payload?.btn} />
        <SensorCard label="Joystick Switch (Confirm)" value={payload?.sw} />
        {payload?.status !== undefined && (
          <SensorCard label="Status" value={payload.status} />
        )}
      </section>

      <SensorDataViewer sensorData={sensorData} />
    </main>
  );
}