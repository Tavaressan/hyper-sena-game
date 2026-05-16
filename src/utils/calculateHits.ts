export function calculateHits(bet: number[], result: number[]): number {
  let hits = 0;
  for (const num of bet) {
    if (result.includes(num)) {
      hits++;
    }
  }
  return hits;
}
