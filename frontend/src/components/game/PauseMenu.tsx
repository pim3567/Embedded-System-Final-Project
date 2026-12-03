"use client";

type PauseMenuProps = {
  selectedIndex?: number;
  onResume: () => void;
  onRestart: () => void;
  onGiveUp: () => void;
};

export function PauseMenu({
  selectedIndex = 0,
  onResume,
  onRestart,
  onGiveUp,
}: PauseMenuProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
      <div className="modal">
        <h2 id="pause-title">Paused</h2>
        <div className="modal-actions">
          <button className={`button${selectedIndex === 0 ? " selected-action" : ""}`} type="button" onClick={onResume}>Resume</button>
          <button className={`button${selectedIndex === 1 ? " selected-action" : ""}`} type="button" onClick={onRestart}>Restart</button>
          <button className={`button${selectedIndex === 2 ? " selected-action" : ""}`} type="button" onClick={onGiveUp}>Give Up</button>
        </div>
      </div>
    </div>
  );
}
