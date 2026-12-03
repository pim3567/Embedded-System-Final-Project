"use client";

import { createContext, useEffect, useState, type ReactNode } from "react";
import { socket } from "@/lib/socket";
import type { ConnectionStatus } from "@/types/sensor";

export type SensorSocketContextValue = {
  status: ConnectionStatus;
  error: string | null;
  sensorData: unknown;
};

export const SensorSocketContext =
  createContext<SensorSocketContextValue | null>(null);

export function SocketProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] =
    useState<ConnectionStatus>("connecting");
  const [error, setError] = useState<string | null>(null);
  const [sensorData, setSensorData] = useState<unknown>(null);

  useEffect(() => {
    const onConnect = () => {
      setStatus("connected");
      setError(null);
    };

    const onDisconnect = () => {
      setStatus("disconnected");
    };

    const onError = (err: Error) => {
      setStatus("error");
      setError(err.message);
    };

    const onSensorUpdate = (data: unknown) => {
      setSensorData(data);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onError);
    socket.on("sensor_update", onSensorUpdate);

    if (socket.connected) {
      setStatus("connected");
    } else {
      setStatus("connecting");
      socket.connect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onError);
      socket.off("sensor_update", onSensorUpdate);
      socket.disconnect();
    };
  }, []);

  return (
    <SensorSocketContext.Provider value={{ status, error, sensorData }}>
      {children}
    </SensorSocketContext.Provider>
  );
}
