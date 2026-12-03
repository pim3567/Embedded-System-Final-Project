"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ColorPad } from "@/components/game/ColorPad";
import { GameOver } from "@/components/game/GameOver";
import { PauseMenu } from "@/components/game/PauseMenu";
import { useColorMemoryGame } from "@/features/game/hooks/useColorMemoryGame";
import { useJoystick } from "@/hooks/useJoystick";
import {
  DEFAULT_JOYSTICK_CALIBRATION,
  moveGridPosition,
  type GridPosition,
  type JoystickDirection,
} from "@/lib/joystick";
import type { BoardColor } from "@/lib/boardOutput";
import type { GameColor } from "@/types/game";

export default function GamePage() {
  const game = useColorMemoryGame();
  const [gridPosition, setGridPosition] = useState<GridPosition>("A");
  const [pauseIndex, setPauseIndex] = useState(0);
  const [gameOverIndex, setGameOverIndex] = useState(0);

  const positionToColor: Record<GridPosition, GameColor> = {
    A: "red",
    B: "purple",
    C: "blue",
    D: "green",
  };
  const positionToId: Record<GridPosition, BoardColor> = {
    A: 1,
    B: 2,
    C: 3,
    D: 4,
  };
  const selected = positionToColor[gridPosition];

  const handleDirection = useCallback((direction: JoystickDirection) => {
    if (game.phase === "answering") {
      const next = moveGridPosition(gridPosition, direction);
      if (next !== gridPosition) {
        game.clearAnswerFeedback();
        setGridPosition(next);
      }
      return;
    }
    if (game.phase === "paused") {
      setPauseIndex((current) => {
        if (direction === "up") return Math.max(0, current - 1);
        if (direction === "down") return Math.min(3, current + 1);
        return current;
      });
      return;
    }
    if (game.phase === "gameover") {
      setGameOverIndex((current) => {
        if (direction === "up") return 0;
        if (direction === "down") return 1;
        if (direction === "left") return 0;
        if (direction === "right") return 1;
        return current;
      });
    }
  }, [game.phase, game.clearAnswerFeedback, gridPosition]);

  const handleConfirm = useCallback(() => {
    if (game.phase === "answering") {
      game.submitAnswer(positionToId[gridPosition]);
    } else if (game.phase === "paused") {
      if (pauseIndex === 0) game.resume();
      if (pauseIndex === 1) game.restart();
      if (pauseIndex === 2) game.giveUp();
    } else if (game.phase === "gameover") {
      if (gameOverIndex === 0) game.restart();
      if (gameOverIndex === 1) window.location.assign("/");
    }
  }, [game, gameOverIndex, gridPosition, pauseIndex]);

  useJoystick(
    DEFAULT_JOYSTICK_CALIBRATION,
    handleDirection,
    handleConfirm,
  );

  useEffect(() => {
    if (game.phase === "paused") setPauseIndex(0);
    if (game.phase === "gameover") setGameOverIndex(0);
  }, [game.phase]);

  return (
    <main className="shell game-shell">
      <header className="game-header">
        <div className="game-stats">
          <div className="score-card">
            <span>Score / Round</span>
            <strong>{game.score} / {game.score + 1}</strong>
          </div>
          <div className="score-card">
            <span>Hints</span>
            <strong>{game.hintsRemaining}</strong>
          </div>
        </div>

        <div className="score-card">
          <span>Best Score</span>
          <strong>{game.bestScore}</strong>
        </div>

        {game.phase !== "paused" && game.phase !== "gameover" ? (
          <button className="button pause-button" type="button" onClick={game.pause}>
            Pause
          </button>
        ) : (
          <Link className="button pause-button" href="/">Home</Link>
        )}
      </header>

      <ColorPad
        selected={selected}
        answerFeedback={
          game.answerFeedback
            ? {
                ...game.answerFeedback,
                color: ({ 1: "red", 2: "purple", 3: "blue", 4: "green" } as Record<BoardColor, GameColor>)[
                  game.answerFeedback.color
                ],
              }
            : null
        }
        onSelect={(color) => {
          const position = (
            { red: "A", purple: "B", blue: "C", green: "D" } as Record<GameColor, GridPosition>
          )[color];
          if (position !== gridPosition) game.clearAnswerFeedback();
          setGridPosition(position);
        }}
      />

      {game.phase === "showing-sequence" && (
        <p className="game-phase" aria-live="polite">Watch the sequence</p>
      )}
      {game.phase === "answering" && (
        <p className="game-phase" aria-live="polite">
          {game.hintColor !== null
            ? `Hint: ${["Red", "Purple", "Blue", "Green"][game.hintColor - 1]}`
            : "Repeat the sequence"}
        </p>
      )}

      {game.phase === "paused" && (
        <PauseMenu
          selectedIndex={pauseIndex}
          onResume={game.resume}
          onRestart={game.restart}
          onGiveUp={game.giveUp}
        />
      )}

      {game.phase === "gameover" && (
        <GameOver
          score={game.score}
          bestScore={game.bestScore}
          selectedIndex={gameOverIndex}
          onPlayAgain={game.restart}
        />
      )}
    </main>
  );
}
