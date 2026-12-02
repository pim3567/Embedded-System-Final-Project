"use client";

import { useEffect, useRef } from "react";
import { useSensorSocket } from "@/hooks/useSensorSocket";
import {
  deriveJoystickDirection,
  type JoystickCalibration,
  type JoystickDirection,
} from "@/lib/joystick";
import type { SensorPayload } from "@/types/sensor";

export function useJoystick(
  calibration: JoystickCalibration,
  onDirection: (direction: JoystickDirection) => void,
  onConfirmed: () => void,
) {
  const { sensorData } = useSensorSocket();
  const payload =
    typeof sensorData === "object" && sensorData !== null
      ? (sensorData as SensorPayload)
      : null;

  const lastDirection = useRef<JoystickDirection | null>(null);
  const wasPressed = useRef(false);

  useEffect(() => {
    const direction = deriveJoystickDirection(
      payload?.joy_x,
      payload?.joy_y,
      calibration,
    );

    if (direction !== lastDirection.current) {
      lastDirection.current = direction;
      if (direction) {
        onDirection(direction);
      }
    }

    const buttonValue = payload?.btn;
    const isPressed =
      buttonValue === true ||
      buttonValue === 1;

    if (isPressed && !wasPressed.current) {
      onConfirmed();
    }
    wasPressed.current = isPressed;
  }, [payload?.joy_x, payload?.joy_y, payload?.btn, calibration, onDirection, onConfirmed]);

  return {
    joyX: payload?.joy_x ?? null,
    joyY: payload?.joy_y ?? null,
    button: payload?.btn ?? null,
  };
}
