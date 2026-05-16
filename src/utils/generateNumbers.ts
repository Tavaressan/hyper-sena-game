export function generateRandomNumbers(quantity: number): number[] {
  const numbers = new Set<number>();
  while (numbers.size < quantity) {
    const randomNum = Math.floor(Math.random() * 60) + 1;
    numbers.add(randomNum);
  }
  return Array.from(numbers).sort((a, b) => a - b);
}

export function validateBet(numbers: number[]): boolean {
  return numbers.length >= 6 && numbers.length <= 20;
}

export function generateTicketNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let ticket = '';
  for (let i = 0; i < 8; i++) {
    ticket += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ticket;
}
