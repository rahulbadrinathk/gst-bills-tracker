export interface Bill {
  id: string;
  fromGst: string;
  fromCompany: string;
  toGst: string;
  toCompany: string;
  mediatorName: string;
  amountInLakhs: number;
  commissionPerLakh: number;
  totalCommission: number;
  date: string;
}
