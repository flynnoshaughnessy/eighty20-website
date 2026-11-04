"use client";

const cardBase =
  "option-card group relative flex min-h-[64px] w-full items-center justify-between gap-4 rounded-xl border-2 px-5 py-4 text-left text-[17px] font-semibold leading-snug transition-[border-color,background-color,transform] duration-150 sm:min-h-[72px] sm:px-6 sm:text-lg";

const stateClasses = (selected: boolean, disabled?: boolean) =>
  selected
    ? "border-accent bg-accent/[0.06] text-ink"
    : disabled
      ? "cursor-not-allowed border-line bg-white text-ink/40"
      : "cursor-pointer border-line bg-white text-ink hover:border-ink active:scale-[0.99]";

/** Single-choice option: a button that records the answer and advances. */
export function ChoiceCard({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`${cardBase} ${stateClasses(selected)}`}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          selected ? "border-accent bg-accent" : "border-line group-hover:border-ink"
        }`}
      >
        <span className={`size-2 rounded-full bg-white ${selected ? "opacity-100" : "opacity-0"}`} />
      </span>
    </button>
  );
}

/** Multi-select option: a native checkbox styled as a card. */
export function CheckCard({
  label,
  checked,
  disabled,
  onToggle,
  name,
  value,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onToggle: () => void;
  name: string;
  value: string;
}) {
  return (
    <label className={`${cardBase} ${stateClasses(checked, disabled)}`}>
      <input
        type="checkbox"
        name={name}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={onToggle}
        className="sr-only"
      />
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
          checked ? "border-accent bg-accent" : "border-line group-hover:border-ink"
        }`}
      >
        <svg
          viewBox="0 0 16 16"
          className={`size-3.5 text-white ${checked ? "opacity-100" : "opacity-0"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8.5l3.2 3L13 4.5" />
        </svg>
      </span>
    </label>
  );
}
