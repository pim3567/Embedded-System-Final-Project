"use client";

import type { GameColor } from "@/types/game";

type ColorPadProps = {
  selected: GameColor;
  onSelect: (color: GameColor) => void;
  answerFeedback?: {
    color: GameColor;
    result: "correct" | "incorrect";
    id: number;
  } | null;
};

const colors: GameColor[] = ["red", "purple", "blue", "green"];

export function ColorPad({ selected, onSelect, answerFeedback = null }: ColorPadProps) {
  return (
    <div className="color-grid" aria-label="Color choices">
      {colors.map((color) => (
        <button
          key={
            answerFeedback?.color === color
              ? `${color}-${answerFeedback.id}`
              : color
          }
          type="button"
          className={[
            "color-choice",
            color,
            selected === color ? "selected" : "",
            answerFeedback?.color === color
              ? `answer-feedback-${answerFeedback.result}`
              : "",
          ].filter(Boolean).join(" ")}
          aria-pressed={selected === color}
          onClick={() => onSelect(color)}
        >
          {color}
        </button>
      ))}
    </div>
  );
}
