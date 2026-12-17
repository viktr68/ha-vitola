// A live sensor reading with the humidor's calibration (SPEC §5b): the one place the
// panel and the cards correct it, as the backend's calibration.correct does.
// No imports, so Node's test runner can load it as is.

export function corrected(raw: string | undefined, offset: number | undefined, humidity: boolean): number {
  const value = parseFloat(raw ?? "");
  if (isNaN(value)) return value;
  const sum = Math.round((value + (offset ?? 0)) * 100) / 100;
  return humidity ? Math.min(Math.max(sum, 0), 100) : sum;
}
