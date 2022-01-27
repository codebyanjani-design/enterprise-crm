export interface Deal {
  id: string;
  title: string;
  value: number;
  customerName: string;
  status: 'OPEN' | 'WON' | 'LOST';
  createdAt: Date;
  updatedAt: Date;
}
