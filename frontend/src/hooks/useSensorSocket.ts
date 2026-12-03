"use client";

import { useContext } from "react";
import { SensorSocketContext } from "@/providers/SocketProvider";

export function useSensorSocket() {
  const context = useContext(SensorSocketContext);
  if (!context) {
    throw new Error("useSensorSocket must be used within SocketProvider");
  }
  return context;
}