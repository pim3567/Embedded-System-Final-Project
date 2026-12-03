type SensorCardProps = {
  label: string;
  value: unknown;
};

export function SensorCard({ label, value }: SensorCardProps) {
  const displayValue =
    value === null || value === undefined
      ? "Not in payload"
      : typeof value === "object"
        ? JSON.stringify(value)
        : String(value);

  return (
    <article className="sensor-card">
      <span>{label}</span>
      <strong>{displayValue}</strong>
    </article>
  );
}
