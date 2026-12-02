"use client";

import type { GameColor } from "@/types/game";

type ColorPadProps = {
  selected: GameColor;
  onSelect: (color: GameColor) => void;
};

const colors: GameColor[] = ["red", "yellow", "blue", "green"];

export function ColorPad({ selected, onSelect }: ColorPadProps) {
  return (
    <div className="color-grid" aria-label="Color choices">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          className={`color-choice ${color}${selected === color ? " selected" : ""}`}
          aria-pressed={selected === color}
          onClick={() => onSelect(color)}
        >
          {color}
        </button>
      ))}
    </div>
  );
}
