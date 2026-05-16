export type RootStackParamList = {
  Home: undefined;
  Bet: undefined;
  Draw: {
    bet: number[];
    teimosinha: number;
  };
  Result: {
    bet: number[];
    teimosinha: number;
    drawnNumbers: number[];
    hits: number;
    ticketNumber: string;
  };
};
