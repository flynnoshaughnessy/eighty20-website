export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      role="progressbar"
      aria-label="Snapshot progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={label}
      className="h-1.5 w-full overflow-hidden bg-line"
    >
      <div
        className="h-full bg-accent transition-[width] duration-500 ease-out"
        style={{ width: `${Math.max(pct, 3)}%` }}
      />
    </div>
  );
}
