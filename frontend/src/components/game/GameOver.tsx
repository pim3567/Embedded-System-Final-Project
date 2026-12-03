"use client";

import Link from "next/link";

type GameOverProps = {
  score: number;
  bestScore: number;
  selectedIndex?: number;
  onPlayAgain: () => void;
};

export function GameOver({ score, bestScore, selectedIndex = 0, onPlayAgain }: GameOverProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="gameover-title">
      <div className="modal">
        <h2 id="gameover-title">Game Over</h2>
        <div className="gameover-stats">
          <div className="score-card"><span>Final Score</span><strong>{score}</strong></div>
          <div className="score-card"><span>Best Score</span><strong>{bestScore}</strong></div>
        </div>
        <div className="modal-actions">
          <button className={`button button-primary${selectedIndex === 0 ? " selected-action" : ""}`} type="button" onClick={onPlayAgain}>Play Again</button>
          <Link className={`button${selectedIndex === 1 ? " selected-action" : ""}`} href="/">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
