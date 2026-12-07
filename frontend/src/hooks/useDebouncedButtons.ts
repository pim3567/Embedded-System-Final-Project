"use client";

import { useEffect, useRef, useState } from "react";
import { useSensorSocket } from "@/hooks/useSensorSocket";
import type { SensorPayload } from "@/types/sensor";

const DEBOUNCE_MS = 40;

type ButtonDebounceState = {
  stable: boolean | null;
  candidate: boolean | null;
  timer: number | null;
};

function isPressedSignal(value: unknown): boolean | null {
  if (value === true || value === 1) return true;
  if (value === false || value === 0) return false;
  return null;
}

export function useDebouncedButtons() {
  const { sensorData } = useSensorSocket();
  const [joystickButtonPressed, setJoystickButtonPressed] = useState(false);
  const [switchValuePressed, setSwitchValuePressed] = useState<boolean | null>(null);
  const joystickButton = useRef<ButtonDebounceState>({
    stable: false,
    candidate: null,
    timer: null,
  });
  const switchValue = useRef<ButtonDebounceState>({
    stable: null,
    candidate: null,
    timer: null,
  });

  useEffect(() => {
    const payload =
      typeof sensorData === "object" && sensorData !== null
        ? (sensorData as SensorPayload)
        : null;

    const update = (
      input: unknown,
      state: ButtonDebounceState,
      setPressed: (pressed: boolean) => void,
    ) => {
      const next = isPressedSignal(input);
      if (next === null) return;

      if (next === state.stable) {
        state.candidate = null;
        if (state.timer !== null) {
          window.clearTimeout(state.timer);
          state.timer = null;
        }
        return;
      }

      if (state.candidate === next) return;

      if (state.timer !== null) window.clearTimeout(state.timer);
      state.candidate = next;
      state.timer = window.setTimeout(() => {
        if (state.candidate !== next) return;
        state.stable = next;
        state.candidate = null;
        state.timer = null;
        setPressed(next);
      }, DEBOUNCE_MS);
    };

    update(payload?.btn, joystickButton.current, setJoystickButtonPressed);
    update(payload?.sw, switchValue.current, setSwitchValuePressed);
  }, [sensorData]);

  useEffect(() => () => {
    if (joystickButton.current.timer !== null) {
      window.clearTimeout(joystickButton.current.timer);
    }
    if (switchValue.current.timer !== null) {
      window.clearTimeout(switchValue.current.timer);
    }
  }, []);

  return { joystickButtonPressed, switchValuePressed };
}
