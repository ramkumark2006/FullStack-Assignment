export interface Student {
  id: number;
  name: string;
  rollNo: string;
  totalFee: number;
  paidAmount: number;
  status: 'Paid' | 'Pending';
}
