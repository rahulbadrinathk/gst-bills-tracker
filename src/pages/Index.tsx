import { useState } from "react";
import { getBills, deleteBill } from "@/lib/bills-store";
import { Bill } from "@/lib/types";
import AddBillForm from "@/components/AddBillForm";
import BillsTable from "@/components/BillsTable";
import SummaryCards from "@/components/SummaryCards";
import { toast } from "sonner";
import { Receipt } from "lucide-react";

export default function Index() {
  const [bills, setBills] = useState<Bill[]>(getBills);

  const handleBillAdded = (bill: Bill) => {
    setBills((prev) => [bill, ...prev]);
  };

  const handleDelete = (id: string) => {
    const updated = deleteBill(id);
    setBills(updated);
    toast.info("Bill deleted");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-5xl px-4 py-5 flex items-center gap-3">
          <div className="rounded-lg bg-primary p-2">
            <Receipt className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">GST Bill Tracker</h1>
            <p className="text-sm text-muted-foreground">Track bills & commissions</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 space-y-6">
        <SummaryCards bills={bills} />
        <AddBillForm onBillAdded={handleBillAdded} />
        <BillsTable bills={bills} onDelete={handleDelete} />
      </main>
    </div>
  );
}
