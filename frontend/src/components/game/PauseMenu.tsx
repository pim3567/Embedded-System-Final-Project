"use client";

type PauseMenuProps = {
  soundOn: boolean;
  onSoundToggle: () => void;
  onResume: () => void;
  onRestart: () => void;
  onGiveUp: () => void;
};

export function PauseMenu({
  soundOn,
  onSoundToggle,
  onResume,
  onRestart,
  onGiveUp,
}: PauseMenuProps) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="pause-title">
      <div className="modal">
        <h2 id="pause-title">Paused</h2>
        <div className="modal-actions">
          <button className="button button-primary" type="button" onClick={onResume}>Resume</button>
          <button className="button" type="button" onClick={onRestart}>Restart</button>
          <button className="button" type="button" onClick={onGiveUp}>Give Up</button>
        </div>
        <div className="sound-row">
          <span>Sound</span>
          <button
            type="button"
            role="switch"
            aria-checked={soundOn}
            aria-label="Toggle sound"
            className={`switch${soundOn ? " on" : ""}`}
            onClick={onSoundToggle}
          />
        </div>
      </div>
    </div>
  );
}
