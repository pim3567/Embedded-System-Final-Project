"use client";

import { useEffect, useRef } from "react";
import { useDebouncedButtons } from "@/hooks/useDebouncedButtons";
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
  const { joystickSwitchPressed } = useDebouncedButtons();
  const payload =
    typeof sensorData === "object" && sensorData !== null
      ? (sensorData as SensorPayload)
      : null;

  const lastDirection = useRef<JoystickDirection | null>(null);
  const switchArmed = useRef(false);

  useEffect(() => {
    const joyX =
      typeof payload?.x === "number"
        ? payload.x
        : payload?.joy_x;
    const joyY =
      typeof payload?.y === "number"
        ? payload.y
        : payload?.joy_y;
    const direction = deriveJoystickDirection(
      joyX,
      joyY,
      calibration,
    );

    if (direction !== lastDirection.current) {
      lastDirection.current = direction;
      if (direction) {
        onDirection(direction);
      }
    }

  }, [sensorData, calibration, onDirection, onConfirmed]);

  useEffect(() => {
    if (joystickSwitchPressed === false) {
      switchArmed.current = true;
    } else if (joystickSwitchPressed === true && switchArmed.current) {
      switchArmed.current = false;
      onConfirmed();
    }
  }, [joystickSwitchPressed, onConfirmed]);

  return {
    joyX:
      typeof payload?.x === "number"
        ? payload.x
        : payload?.joy_x ?? null,
    joyY:
      typeof payload?.y === "number"
        ? payload.y
        : payload?.joy_y ?? null,
    boardButton: payload?.btn ?? null,
    joystickSwitch: payload?.sw ?? null,
  };
}
