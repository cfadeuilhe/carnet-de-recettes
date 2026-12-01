/** 75 → "1 h 15", 20 → "20 min" */
export function formatMinutes(minutes: number | null | undefined): string | null {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m.toString().padStart(2, '0')}`;
}

/** 1.5 + "kg" → "1,5 kg" ; null → "" */
export function formatQuantity(quantity: number | null, unit: string | null): string {
  if (quantity == null) return '';
  const q = Number.isInteger(quantity)
    ? String(quantity)
    : quantity.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
  return unit ? `${q} ${unit}` : q;
}

export function totalMinutes(prep: number | null, cook: number | null): number {
  return (prep ?? 0) + (cook ?? 0);
}
