"use client";

import type { GridPosition } from "@/lib/joystick";

const choices = [
  { position: 1, color: "red", label: "1 / Red" },
  { position: 2, color: "purple", label: "2 / Purple" },
  { position: 3, color: "blue", label: "3 / Blue" },
  { position: 4, color: "green", label: "4 / Green" },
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
