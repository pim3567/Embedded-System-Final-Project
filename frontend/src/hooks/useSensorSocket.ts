"use client";

import { useEffect, useState } from "react";
import { socket } from "@/lib/socket";

type ConnectionStatus =
  | "connecting"
  | "connected"
  | "disconnected"
  | "error";

export function useSensorSocket() {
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

    if (!socket.connected) {
      setStatus("connecting");
      socket.connect();
    }

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onError);
      socket.off("sensor_update", onSensorUpdate);
    };
  }, []);

  return {
    status,
    error,
    sensorData,
  };
}