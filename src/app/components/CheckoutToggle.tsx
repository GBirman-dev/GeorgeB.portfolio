import { useState } from "react";

type Version = "before" | "after";

// Absolute rates on a 0–100% bar. After = before × 1.45 (conversion) and × 0.75 (drop-off).
const DATA: Record<Version, { conversion: number; dropoff: number; cLabel: string; dLabel: string }> = {
  before: { conversion: 0.14, dropoff: 0.74, cLabel: "14%", dLabel: "74%" },
  after: { conversion: 0.203, dropoff: 0.555, cLabel: "20.3%", dLabel: "55.5%" },
};

function Bar({ label, value, text, win }: { label: string; value: number; text: string; win: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-sm text-ink/80 mb-1">
        <span>{label}</span>
        <span className="font-medium tabular-nums">{text}</span>
      </div>
      <div className="h-3 rounded-full bg-mint overflow-hidden" aria-hidden="true">
        <div
          className={`h-full w-full origin-left rounded-full transition-transform duration-500 ease-[var(--ease)] motion-reduce:transition-none ${
            win ? "bg-green" : "bg-ink/40"
          }`}
          style={{ transform: `scaleX(${value})` }}
        />
      </div>
    </div>
  );
}

export function CheckoutToggle() {
  const [version, setVersion] = useState<Version>("before");
  const d = DATA[version];
  const after = version === "after";

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      setVersion(after ? "before" : "after");
    }
  };

  return (
    <div className="rounded-2xl bg-paper p-6 md:p-8 border border-hairline">
      <h3 className="text-xl font-semibold text-ink">Paywall test: before and after</h3>

      <div role="radiogroup" aria-label="Paywall version" onKeyDown={onKey} className="mt-4 inline-flex rounded-xl bg-mint p-1">
        {(["before", "after"] as Version[]).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={version === v}
            tabIndex={version === v ? 0 : -1}
            onClick={() => setVersion(v)}
            className={`min-h-11 px-6 rounded-lg text-sm font-medium capitalize transition-colors motion-reduce:transition-none ${
              version === v ? "bg-ink text-white" : "text-ink hover:bg-paper"
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        <Bar label="Paid conversion" value={d.conversion} text={d.cLabel} win={after} />
        <Bar label="Drop-off at the paywall" value={d.dropoff} text={d.dLabel} win={after} />
      </div>

      <p className="mt-6 text-number font-semibold text-ink tabular-nums" aria-live="polite">
        {d.cLabel}
        <span className="sr-only">
          {after
            ? " paid conversion after the change, up 45% from 14%. Drop-off fell 25%, from 74% to 55.5%."
            : " paid conversion before the change, with 74% drop-off at the paywall."}
        </span>
      </p>
      <p className="mt-1 text-sm text-ink/70">
        {after ? "After: paid conversion 14% → 20.3% (+45%), drop-off 74% → 55.5% (-25%)" : "Before: 14% paid conversion, 74% of users dropped off at the paywall"}
      </p>
    </div>
  );
}
