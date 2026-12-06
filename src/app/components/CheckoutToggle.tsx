import { useState } from "react";

type Version = "v1" | "v2";

// Indexed to KeyScout v1 = 100. Derived from +45% and -25%, nothing else is shown.
const DATA: Record<Version, { conversion: number; dropoff: number }> = {
  v1: { conversion: 100, dropoff: 100 },
  v2: { conversion: 145, dropoff: 75 },
};
const SCALE = 160; // bar track = 160 index points

const STEPS = ["Start", "Step", "Step", "Checkout", "Paid"];

function Bar({ label, value, win }: { label: string; value: number; win: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-sm text-ink/80 mb-1">
        <span>{label}</span>
        <span className="font-medium tabular-nums">{value}</span>
      </div>
      <div className="h-3 rounded-full bg-mint overflow-hidden" aria-hidden="true">
        <div
          className={`h-full w-full origin-left rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none ${
            win ? "bg-signal" : "bg-ink/40"
          }`}
          style={{ transform: `scaleX(${value / SCALE})` }}
        />
      </div>
    </div>
  );
}

export function CheckoutToggle() {
  const [version, setVersion] = useState<Version>("v1");
  const d = DATA[version];
  const isV2 = version === "v2";

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setVersion(isV2 ? "v1" : "v2");
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 md:p-8 border border-hairline">
      <p className="text-label font-mono uppercase text-ink/75 mb-4">KeyScout, one A/B test</p>

      <div role="radiogroup" aria-label="KeyScout version" onKeyDown={onKey} className="inline-flex rounded-xl bg-mint p-1">
        {(["v1", "v2"] as Version[]).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={version === v}
            tabIndex={version === v ? 0 : -1}
            onClick={() => setVersion(v)}
            className={`min-h-11 px-6 rounded-lg text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              version === v ? "bg-ink text-white" : "text-ink hover:bg-white/60"
            }`}
          >
            {v === "v1" ? "KeyScout v1" : "KeyScout v2"}
          </button>
        ))}
      </div>

      <ol className="mt-6 flex flex-wrap items-center gap-2 text-sm" aria-label="Checkout flow, schematic">
        {STEPS.map((s, i) => (
          <li key={i} className="flex items-center gap-2">
            <span
              className={`px-3 py-2 rounded-lg border transition-colors motion-reduce:transition-none ${
                s === "Checkout"
                  ? isV2
                    ? "border-signal text-signal font-medium"
                    : "border-ink/40 text-ink font-medium"
                  : "border-hairline text-ink/70"
              }`}
            >
              {s}
            </span>
            {i < STEPS.length - 1 && <span aria-hidden="true" className="text-ink/30">→</span>}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-ink/75">Schematic, not the real screens.</p>

      <div className="mt-6 space-y-4">
        <Bar label="Checkout conversion to paid subscription" value={d.conversion} win={isV2} />
        <Bar label="Drop-off at checkout" value={d.dropoff} win={isV2} />
      </div>

      <p className="mt-6 text-number font-semibold text-ink tabular-nums" aria-live="polite">
        {isV2 ? "+45% · -25%" : "Baseline 100"}
        <span className="sr-only">
          {isV2
            ? " KeyScout v2: checkout conversion index 145 and drop-off index 75, against v1 at 100."
            : " KeyScout v1: checkout conversion index 100 and drop-off index 100."}
        </span>
      </p>
      <p className="mt-2 text-sm text-ink/70">
        +45% checkout conversion to paid subscription and -25% drop-off, in one A/B test. Bars are indexed to v1 = 100.
      </p>
    </div>
  );
}
