import { Bill } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { IndianRupee, FileText, TrendingUp } from "lucide-react";

interface Props {
  bills: Bill[];
}

export default function SummaryCards({ bills }: Props) {
  const totalAmount = bills.reduce((s, b) => s + b.amountInLakhs, 0);
  const totalCommission = bills.reduce((s, b) => s + b.totalCommission, 0);

  const stats = [
    {
      label: "Total Bills",
      value: bills.length.toString(),
      icon: FileText,
    },
    {
      label: "Total Amount",
      value: `₹${totalAmount.toLocaleString("en-IN")} L`,
      icon: TrendingUp,
    },
    {
      label: "Total Commission",
      value: `₹${totalCommission.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      highlight: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((s) => (
        <Card
          key={s.label}
          className={s.highlight ? "border-primary/30 bg-accent" : ""}
        >
          <CardContent className="flex items-center gap-4 p-5">
            <div className={`rounded-lg p-2.5 ${s.highlight ? "bg-primary/10" : "bg-secondary"}`}>
              <s.icon className={`h-5 w-5 ${s.highlight ? "text-primary" : "text-muted-foreground"}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className={`text-xl font-bold ${s.highlight ? "text-primary" : "text-foreground"}`}>
                {s.value}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
