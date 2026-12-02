"use client";

import { useSensorSocket } from "@/hooks/useSensorSocket";

export default function SensorDashboard() {
  const { status, error, sensorData } = useSensorSocket();

  return (
    <main>
      <h1>Sensor Dashboard</h1>

      <p>Connection: {status}</p>

      {error && <p>{error}</p>}

      <h2>Latest Sensor Data</h2>

      <pre>
        {JSON.stringify(sensorData, null, 2)}
      </pre>
    </main>
  );
}