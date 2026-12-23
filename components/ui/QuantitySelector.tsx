import { Minus, Plus } from "lucide-react";

export function QuantitySelector({ value, max, onChange, label }: { value: number; max: number; onChange: (value: number) => void; label: string }) {
  const button = "grid size-11 place-items-center rounded-full text-teal hover:bg-cream disabled:opacity-40";
  return (
    <div role="group" aria-label={label} className="inline-flex h-12 items-center rounded-full border border-teal bg-white/40">
      <button type="button" className={button} disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Minus className="size-4" /></button>
      <span className="min-w-7 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Plus className="size-4" /></button>
    </div>
  );
}
