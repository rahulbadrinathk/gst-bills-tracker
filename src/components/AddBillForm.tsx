import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { addBill } from "@/lib/bills-store";
import { Bill } from "@/lib/types";
import { toast } from "sonner";

const GST_REGEX = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/;

interface Props {
  onBillAdded: (bill: Bill) => void;
}

export default function AddBillForm({ onBillAdded }: Props) {
  const [fromGst, setFromGst] = useState("");
  const [fromCompany, setFromCompany] = useState("");
  const [toGst, setToGst] = useState("");
  const [toCompany, setToCompany] = useState("");
  const [mediatorName, setMediatorName] = useState("");
  const [amountInLakhs, setAmountInLakhs] = useState("");
  const [commissionPerLakh, setCommissionPerLakh] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedFrom = fromGst.trim().toUpperCase();
    const trimmedTo = toGst.trim().toUpperCase();

    if (!GST_REGEX.test(trimmedFrom)) {
      toast.error("Invalid 'From' GST number format");
      return;
    }
    if (!GST_REGEX.test(trimmedTo)) {
      toast.error("Invalid 'To' GST number format");
      return;
    }
    if (!fromCompany.trim()) {
      toast.error("Enter 'From' company name");
      return;
    }
    if (!toCompany.trim()) {
      toast.error("Enter 'To' company name");
      return;
    }
    if (!mediatorName.trim()) {
      toast.error("Enter mediator name");
      return;
    }

    const amount = parseFloat(amountInLakhs);
    const commission = parseFloat(commissionPerLakh);

    if (isNaN(amount) || amount <= 0) {
      toast.error("Enter a valid amount in lakhs");
      return;
    }
    if (isNaN(commission) || commission < 0) {
      toast.error("Enter a valid commission per lakh");
      return;
    }

    const bill = addBill({
      fromGst: trimmedFrom,
      fromCompany: fromCompany.trim(),
      toGst: trimmedTo,
      toCompany: toCompany.trim(),
      mediatorName: mediatorName.trim(),
      amountInLakhs: amount,
      commissionPerLakh: commission,
      date: new Date().toISOString(),
    });

    onBillAdded(bill);
    setFromGst("");
    setFromCompany("");
    setToGst("");
    setToCompany("");
    setMediatorName("");
    setAmountInLakhs("");
    setCommissionPerLakh("");
    toast.success(`Bill added — Commission: ₹${bill.totalCommission.toLocaleString("en-IN")}`);
  };

  const previewCommission =
    !isNaN(parseFloat(amountInLakhs)) && !isNaN(parseFloat(commissionPerLakh))
      ? parseFloat(amountInLakhs) * parseFloat(commissionPerLakh)
      : null;

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Add New Bill</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="mediator">Mediator Name (who is bringing the bill)</Label>
            <Input
              id="mediator"
              placeholder="e.g. Suresh Kumar"
              value={mediatorName}
              onChange={(e) => setMediatorName(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">From (Seller)</h3>
              <div>
                <Label htmlFor="fromCompany">Company Name</Label>
                <Input id="fromCompany" placeholder="e.g. ABC Traders Pvt Ltd" value={fromCompany} onChange={(e) => setFromCompany(e.target.value)} maxLength={150} required />
              </div>
              <div>
                <Label htmlFor="fromGst">GST Number</Label>
                <Input id="fromGst" placeholder="e.g. 29ABCDE1234F1Z5" value={fromGst} onChange={(e) => setFromGst(e.target.value.toUpperCase())} maxLength={15} className="font-mono tracking-wide" required />
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">To (Buyer)</h3>
              <div>
                <Label htmlFor="toCompany">Company Name</Label>
                <Input id="toCompany" placeholder="e.g. XYZ Industries" value={toCompany} onChange={(e) => setToCompany(e.target.value)} maxLength={150} required />
              </div>
              <div>
                <Label htmlFor="toGst">GST Number</Label>
                <Input id="toGst" placeholder="e.g. 36FGHIJ5678K2Z3" value={toGst} onChange={(e) => setToGst(e.target.value.toUpperCase())} maxLength={15} className="font-mono tracking-wide" required />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="amount">Bill Amount (in Lakhs)</Label>
              <Input id="amount" type="number" step="0.01" min="0.01" placeholder="e.g. 5.50" value={amountInLakhs} onChange={(e) => setAmountInLakhs(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="commission">Commission per Lakh (₹)</Label>
              <Input id="commission" type="number" step="1" min="0" placeholder="e.g. 500" value={commissionPerLakh} onChange={(e) => setCommissionPerLakh(e.target.value)} required />
            </div>
          </div>

          {previewCommission !== null && previewCommission > 0 && (
            <div className="rounded-lg bg-accent px-4 py-3 text-sm font-medium text-accent-foreground animate-fade-in">
              Total Commission: <span className="text-primary font-bold text-base">₹{previewCommission.toLocaleString("en-IN")}</span>
            </div>
          )}

          <Button type="submit" className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Add Bill
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
