"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useJoystick } from "@/hooks/useJoystick";
import { DEFAULT_JOYSTICK_CALIBRATION, type JoystickDirection } from "@/lib/joystick";

export default function Page() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleDirection = useCallback((direction: JoystickDirection) => {
    if (direction === "left" || direction === "up") setSelectedIndex(0);
    if (direction === "right" || direction === "down") setSelectedIndex(1);
  }, []);

  const handleConfirm = useCallback(() => {
    window.location.assign(selectedIndex === 0 ? "/game" : "/tutorial");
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
      <h1 className="brand">
        Color <span className="brand-accent">Memory</span>
        <br />
        Game
      </h1>
      <div className="menu-actions">
        <Link className={`button button-primary${selectedIndex === 0 ? " selected-action" : ""}`} href="/game">Play</Link>
        <Link className={`button${selectedIndex === 1 ? " selected-action" : ""}`} href="/tutorial">Tutorial</Link>
      </div>
    </main>
  );
}