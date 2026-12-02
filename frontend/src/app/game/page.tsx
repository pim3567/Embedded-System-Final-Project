"use client";

import Link from "next/link";
import { useState } from "react";
import { ColorPad } from "@/components/game/ColorPad";
import { GameOver } from "@/components/game/GameOver";
import { PauseMenu } from "@/components/game/PauseMenu";
import type { GameColor, GameStatus } from "@/types/game";

export default function GamePage() {
  const [status, setStatus] = useState<GameStatus>("playing");
  const [selected, setSelected] = useState<GameColor>("red");
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [hints, setHints] = useState(3);
  const [soundOn, setSoundOn] = useState(true);
  const bestScore = 12;

  const restart = () => {
    setStatus("playing");
    setSelected("red");
    setScore(0);
    setRound(1);
    setHints(3);
  };

  const giveUp = () => setStatus("gameover");

  return (
    <main className="shell game-shell">
      <header className="game-header">
        <div className="game-stats">
          <div className="score-card">
            <span>Score / Round</span>
            <strong>{score} / {round}</strong>
          </div>
          <div className="score-card">
            <span>Hints</span>
            <strong>{hints}</strong>
          </div>
        </div>

        <div className="score-card">
          <span>Best Score</span>
          <strong>{bestScore}</strong>
        </div>

        {status === "playing" ? (
          <button className="button pause-button" type="button" onClick={() => setStatus("paused")}>
            Pause
          </button>
        ) : (
          <Link className="button pause-button" href="/">Home</Link>
        )}
      </header>

      <ColorPad
        selected={selected}
        onSelect={(color) => {
          setSelected(color);
          setScore((current) => current + 1);
        }}
      />

      {status === "paused" && (
        <PauseMenu
          soundOn={soundOn}
          onSoundToggle={() => setSoundOn((current) => !current)}
          onResume={() => setStatus("playing")}
          onRestart={restart}
          onGiveUp={giveUp}
        />
      )}

      {status === "gameover" && (
        <GameOver
          score={score}
          bestScore={Math.max(score, bestScore)}
          onPlayAgain={restart}
        />
      )}
    </main>
  );
}
