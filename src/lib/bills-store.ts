import { Bill } from "./types";

const STORAGE_KEY = "gst-bills";

export function getBills(): Bill[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveBills(bills: Bill[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bills));
}

export function addBill(bill: Omit<Bill, "id" | "totalCommission">): Bill {
  const newBill: Bill = {
    ...bill,
    id: crypto.randomUUID(),
    totalCommission: bill.amountInLakhs * bill.commissionPerLakh,
  };
  const bills = getBills();
  bills.unshift(newBill);
  saveBills(bills);
  return newBill;
}

export function deleteBill(id: string) {
  const bills = getBills().filter((b) => b.id !== id);
  saveBills(bills);
  return bills;
}
