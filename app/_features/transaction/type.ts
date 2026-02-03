export interface Transaction {
  reference: string;
  type: string;
  amount: number;
  createdAt: string;
  status: string;
}

export interface TransactionsResponse {
  transactions: Transaction[];
  total: number;
  page: number;
}
