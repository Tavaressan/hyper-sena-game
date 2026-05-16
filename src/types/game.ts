export interface GameState {
  bet: number[];
  teimosinha: number;
}

export interface DrawResult {
  drawnNumbers: number[];
  hits: number;
  ticketNumber: string;
}
