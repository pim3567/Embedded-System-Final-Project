import Link from "next/link";

export default function Page() {
  return (
    <main className="shell">
      <h1 className="brand">
        Color <span className="brand-accent">Memory</span>
        <br />
        Game
      </h1>
      <div className="menu-actions">
        <Link className="button button-primary" href="/game">Play</Link>
        <Link className="button" href="/tutorial">Tutorial</Link>
      </div>
      <p className="home-footer">Best Score: <strong>12</strong></p>
    </main>
  );
}