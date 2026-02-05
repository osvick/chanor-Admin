export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
}

export interface CustomersResponse {
  customers: Customer[]; // Following your 'settlements' pattern
  totalCount: number;
  page: number;
}