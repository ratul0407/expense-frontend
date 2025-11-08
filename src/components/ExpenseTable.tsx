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
import { Edit, Trash } from "lucide-react";
import { useGetExpenseQuery } from "@/redux/features/expense.api";
import UpdateExpenseModal from "./UpdateExpense";

type Expense = {
  id: string;
  title: string;
  category: string;
  date: string | Date;
  amount: number;
};

interface ExpensesTableProps {
  expenses: Expense[];
}

export default function ExpensesTable({ expenses }: ExpensesTableProps) {
  const { data } = useGetExpenseQuery(undefined);
  console.log(data);
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No expenses yet.
                </TableCell>
              </TableRow>
            ) : (
              expenses.map((exp) => (
                <TableRow key={exp.id}>
                  <TableCell>{exp.title}</TableCell>
                  <TableCell>{exp.category}</TableCell>
                  <TableCell>{exp.date}</TableCell>
                  <TableCell className="text-right">
                    {exp.amount.toFixed(2)}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <UpdateExpenseModal expense={exp}>
                        <Button
                          size="sm"
                          variant="ghost"
                          aria-label={`Edit ${exp.title}`}
                        >
                          <Edit size={16} />
                        </Button>
                      </UpdateExpenseModal>
                      <Button
                        size="sm"
                        variant="destructive"
                        aria-label={`Delete ${exp.title}`}
                      >
                        <Trash size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
