import ExpenseForm from "@/components/ExpenseForm";
import ExpensesTable from "@/components/ExpenseTable";
import { useGetExpenseQuery } from "@/redux/features/expense.api";
import { Link } from "react-router";

const Dashboard = () => {
  const { data, isLoading } = useGetExpenseQuery(undefined);
  const expenses = data?.data;
  console.log(expenses);
  if (isLoading) {
    return <p> Loading...</p>;
  }
  return (
    <div className="min-h-full min-w-full container mx-auto space-y-10">
      {/* add expense form */}
      <div className="shadow-sm  p-3 rounded-xl max-w-md w-full mx-auto">
        <ExpenseForm />
      </div>
      {/* view expense table */}
      <div>
        <ExpensesTable expenses={expenses} />
      </div>
      {/* expense chart */}
    </div>
  );
};

export default Dashboard;
