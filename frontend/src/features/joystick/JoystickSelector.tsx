"use client";

import type { GridPosition } from "@/lib/joystick";

const choices = [
  { position: "A", color: "red", label: "A / Red" },
  { position: "B", color: "purple", label: "B / Purple" },
  { position: "C", color: "blue", label: "C / Blue" },
  { position: "D", color: "green", label: "D / Green" },
] as const;

type JoystickSelectorProps = {
  selected: GridPosition;
  onSelect: (position: GridPosition) => void;
};

export function JoystickSelector({
  selected,
  onSelect,
}: JoystickSelectorProps) {
  return (
    <div className="color-grid joystick-grid" aria-label="Joystick test grid">
      {choices.map((choice) => (
        <button
          key={choice.position}
          type="button"
          className={`color-choice ${choice.color}${selected === choice.position ? " selected" : ""}`}
          aria-pressed={selected === choice.position}
          onClick={() => onSelect(choice.position)}
        >
          {choice.label}
        </button>
      ))}
    </div>
  );
}
