// app/_features/settlement/type.ts

export interface SettlementItem {
  id: string;

  // amounts
  amount: number;
  currency?: string;

  // parties
  customerId?: string;
  customerName?: string;

  // status + timing
  status?: "pending" | "completed" | "failed" | string;
  createdAt?: string;
  settledAt?: string;

  // allow backend extras without breaking UI
  [key: string]: unknown;
}

export interface SettlementResponse {
  settlements: SettlementItem[];

  totalAmount: number;
  totalCount: number;

  page: number;
  limit?: number;
}
