"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useJoystick } from "@/hooks/useJoystick";
import { useSensorSocket } from "@/hooks/useSensorSocket";
import {
  DEFAULT_JOYSTICK_CALIBRATION,
  moveGridPosition,
  type GridPosition,
  type JoystickDirection,
} from "@/lib/joystick";
import { JoystickSelector } from "./JoystickSelector";

export default function JoystickTester() {
  const { status, error } = useSensorSocket();
  const [selected, setSelected] = useState<GridPosition>("A");
  const [confirmed, setConfirmed] = useState<string | null>(null);
  const [lastDirection, setLastDirection] = useState<JoystickDirection | null>(null);
  const [calibration, setCalibration] = useState(DEFAULT_JOYSTICK_CALIBRATION);

  useEffect(() => {
    const saved = window.localStorage.getItem("joystick-calibration");
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Partial<typeof DEFAULT_JOYSTICK_CALIBRATION>;
      setCalibration((current) => ({ ...current, ...parsed }));
    } catch {
      window.localStorage.removeItem("joystick-calibration");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(
      "joystick-calibration",
      JSON.stringify(calibration),
    );
  }, [calibration]);

  const labels: Record<GridPosition, string> = useMemo(
    () => ({ A: "A / Red", B: "B / Purple", C: "C / Blue", D: "D / Green" }),
    [],
  );

  const handleDirection = useCallback((direction: JoystickDirection) => {
    setLastDirection(direction);
    setSelected((current) => moveGridPosition(current, direction));
  }, []);

  const handleConfirmed = useCallback(() => {
    setConfirmed(`Confirmed ${labels[selected]}`);
  }, [labels, selected]);

  const { joyX, joyY, boardButton, joystickSwitch } = useJoystick(
    calibration,
    handleDirection,
    handleConfirmed,
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      const keyDirections: Partial<Record<string, JoystickDirection>> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
      };
      const direction = keyDirections[event.key];
      if (direction) {
        event.preventDefault();
        handleDirection(direction);
      }
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        handleConfirmed();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleConfirmed, handleDirection]);

  const setNumber = (
    key: "centerX" | "centerY" | "deadZoneX" | "deadZoneY",
    value: number,
  ) => setCalibration((current) => ({ ...current, [key]: value }));

  return (
    <main className="shell joystick-shell">
      <header className="page-header">
        <h1 className="page-title">Joystick Test</h1>
        <Link className="button" href="/">Home</Link>
      </header>

      <div className="joystick-layout">
        <section className="joystick-main">
          <JoystickSelector
            selected={selected}
            onSelect={setSelected}
          />
          <p className="joystick-feedback" aria-live="polite">
            <span>Selected: <strong>{labels[selected]}</strong></span>
            {lastDirection && <span>Direction: <strong>{lastDirection}</strong></span>}
          </p>
          {confirmed && <p className="confirmation" aria-live="polite">{confirmed}</p>}
        </section>

        <aside className="joystick-controls">
          <div className="joystick-status">
            <span className="stat-label">Socket</span>
            <strong className={`connection-status ${status}`}>{status}</strong>
            {error && <p className="connection-error">{error}</p>}
          </div>

          <div className="joystick-values">
            <div><span>Joy X</span><strong>{joyX ?? "No data"}</strong></div>
            <div><span>Joy Y</span><strong>{joyY ?? "No data"}</strong></div>
            <div><span>Board btn / Hint</span><strong>{String(boardButton ?? "No data")}</strong></div>
            <div><span>Joystick sw / Confirm</span><strong>{String(joystickSwitch ?? "No data")}</strong></div>
          </div>

          <section className="calibration-panel">
            <h2>Calibration</h2>
            <label>
              Center X
              <input type="number" min="0" max="4095" value={calibration.centerX}
                onChange={(event) => setNumber("centerX", Number(event.target.value))} />
            </label>
            <label>
              Center Y
              <input type="number" min="0" max="4095" value={calibration.centerY}
                onChange={(event) => setNumber("centerY", Number(event.target.value))} />
            </label>
            <label>
              Dead zone X
              <input type="range" min="0" max="2048" value={calibration.deadZoneX}
                onChange={(event) => setNumber("deadZoneX", Number(event.target.value))} />
              <strong>{calibration.deadZoneX}</strong>
            </label>
            <label>
              Dead zone Y
              <input type="range" min="0" max="2048" value={calibration.deadZoneY}
                onChange={(event) => setNumber("deadZoneY", Number(event.target.value))} />
              <strong>{calibration.deadZoneY}</strong>
            </label>
            <label className="axis-toggle">
              <input type="checkbox" checked={calibration.invertX}
                onChange={(event) => setCalibration((current) => ({ ...current, invertX: event.target.checked }))} />
              Invert X
            </label>
            <label className="axis-toggle">
              <input type="checkbox" checked={calibration.invertY}
                onChange={(event) => setCalibration((current) => ({ ...current, invertY: event.target.checked }))} />
              Invert Y
            </label>
            <label className="axis-toggle">
              <input type="checkbox" checked={calibration.swapAxes}
                onChange={(event) => setCalibration((current) => ({ ...current, swapAxes: event.target.checked }))} />
              Swap X / Y
            </label>
            <button type="button" className="button" onClick={() => setCalibration(DEFAULT_JOYSTICK_CALIBRATION)}>
              Reset Calibration
            </button>
          </section>
        </aside>
      </div>
    </main>
  );
}
