import { Bill } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import { format } from "date-fns";

interface Props {
  bills: Bill[];
  onDelete: (id: string) => void;
}

export default function BillsTable({ bills, onDelete }: Props) {
  if (bills.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          No bills added yet. Add your first bill above.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">
          All Bills ({bills.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Mediator</TableHead>
                <TableHead>From Company</TableHead>
                <TableHead className="font-mono">From GST</TableHead>
                <TableHead>To Company</TableHead>
                <TableHead className="font-mono">To GST</TableHead>
                <TableHead className="text-right">Amount (₹L)</TableHead>
                <TableHead className="text-right">Comm/Lakh</TableHead>
                <TableHead className="text-right">Total Comm.</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id} className="animate-fade-in">
                  <TableCell className="text-muted-foreground text-sm">
                    {format(new Date(bill.date), "dd MMM yyyy")}
                  </TableCell>
                  <TableCell className="font-medium">{bill.mediatorName}</TableCell>
                  <TableCell>{bill.fromCompany}</TableCell>
                  <TableCell className="font-mono text-sm">{bill.fromGst}</TableCell>
                  <TableCell>{bill.toCompany}</TableCell>
                  <TableCell className="font-mono text-sm">{bill.toGst}</TableCell>
                  <TableCell className="text-right font-medium">
                    {bill.amountInLakhs.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right">
                    ₹{bill.commissionPerLakh.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell className="text-right font-bold text-primary">
                    ₹{bill.totalCommission.toLocaleString("en-IN")}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => onDelete(bill.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
