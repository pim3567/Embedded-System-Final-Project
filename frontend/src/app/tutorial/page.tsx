import Link from "next/link";

export default function TutorialPage() {
  return (
    <main className="shell">
      <header className="page-header">
        <h1 className="page-title">How to Play</h1>
        <Link className="button" href="/">Back</Link>
      </header>

      <ol className="tutorial-list">
        <li>Watch the colors displayed by the LED carefully.</li>
        <li>Repeat the sequence using the joystick, then press the switch to confirm.</li>
        <li>Hold the joystick button to reveal a hint. Each game has 3 hints.</li>
      </ol>

      <div className="tutorial-actions">
        <Link className="button button-primary" href="/game">Start Playing</Link>
      </div>
    </main>
  );
}
