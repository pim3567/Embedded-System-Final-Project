"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useJoystick } from "@/hooks/useJoystick";
import { DEFAULT_JOYSTICK_CALIBRATION, type JoystickDirection } from "@/lib/joystick";

export default function TutorialPage() {
  const [selectedIndex, setSelectedIndex] = useState(1);

  const handleDirection = useCallback((direction: JoystickDirection) => {
    if (direction === "left" || direction === "up") setSelectedIndex(0);
    if (direction === "right" || direction === "down") setSelectedIndex(1);
  }, []);

  const handleConfirm = useCallback(() => {
    window.location.assign(selectedIndex === 0 ? "/" : "/game");
  }, [selectedIndex]);

  useJoystick(DEFAULT_JOYSTICK_CALIBRATION, handleDirection, handleConfirm);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") setSelectedIndex(0);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") setSelectedIndex(1);
      if (event.key === "Enter" || event.key === " ") handleConfirm();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleConfirm]);

  return (
    <main className="shell">
      <header className="page-header">
        <h1 className="page-title">How to Play</h1>
      </header>

      <ol className="tutorial-list">
        <li>Watch the colors displayed by the LED carefully.</li>
        <li>Repeat the sequence using the joystick, then press the switch to confirm.</li>
        <li>Hold the board button to reveal a hint. Press the joystick switch to confirm. Each game has 3 hints.</li>
      </ol>

      <div className="tutorial-actions">
        <Link className={`button${selectedIndex === 0 ? " selected-action" : ""}`} href="/">Back</Link>
        <Link className={`button button-primary${selectedIndex === 1 ? " selected-action" : ""}`} href="/game">Start Playing</Link>
      </div>
    </main>
  );
}
