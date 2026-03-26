export interface Expense {
  _id?: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  createdAt?: string;
}

export interface CategoryTotal {
  _id: string;
  total: number;
  count: number;
}
