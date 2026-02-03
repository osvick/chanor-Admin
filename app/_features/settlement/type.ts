export interface Settlement {
  id: string;
  reference: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  recipientName: string;
  bankName?: string;
  createdAt: string;
}

export interface SettlementResponse {
  status: string;
  settlements: {
    provider: string;
    accountNumber: string;
    balanceEstimated: number;
    balanceActual: number;
    lastCheckedAt: string;
  };
}