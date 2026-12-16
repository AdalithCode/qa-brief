/**
 * Turns a displayed price such as "$14.15", "14.15" or "$00.00" into whole cents.
 * Comparing cents avoids floating-point surprises like 0.1 + 0.2 !== 0.3.
 */
export function toCents(text: string): number {
  const match = text.replace(/,/g, '').match(/\d+(\.\d+)?/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Math.round(parseFloat(match[0]) * 100);
}
