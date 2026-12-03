import type { BoardColor } from "@/lib/boardOutput";

export type GamePhase =
  | "ready"
  | "showing-sequence"
  | "answering"
  | "paused"
  | "gameover";

export function randomColor(): BoardColor {
  return (Math.floor(Math.random() * 4) + 1) as BoardColor;
}

export function appendRandomColor(sequence: BoardColor[]): BoardColor[] {
  return [...sequence, randomColor()];
}
