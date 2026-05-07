import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@radix-ui/react-checkbox";
import { useSelector } from "react-redux"
import { Button } from "./ui/button";
import { Edit2, Trash } from "lucide-react";
import UpdateExpense from "./UpdateExpense";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";


const ExpenseTable = () => {
  const expenses = useSelector(state => state.expense.expenses);
  console.log("Expenses:", expenses);
  const [localExpense, setLocalExpense] = useState([]);
  const [checkeditems, setCheckedItems] = useState({});

  useEffect(() => {
    setLocalExpense(expenses);
  }, [expenses]);

  const totalAmount = localExpense.reduce((acc, expense) => {
    if (!checkeditems[expense._id]) {
      return acc + expense.amount;
    }
    return acc;
  }, 0);

  const handleCheckboxChange = async (expenseId) => {
    const newstatus = !(checkeditems[expenseId] ?? false);

    setCheckedItems((prev) => ({
      ...prev,
      [expenseId]: newstatus
    }));

    setLocalExpense((prev) =>
      prev.map((exp) => exp._id === expenseId ? { ...exp, done: newstatus } : exp)
    );

    try {
      const res = await axios.put(`http://localhost:8000/api/v1/expenses/${expenseId}/done`,
        { done: newstatus },
        {
          headers: {
            'content-Type': 'application/json',
          },
          withCredentials: true
        }
      );

      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Kuch gadbad ho gayi!");
    }
  };
  const removeExpenseHandler = async (expenseId) => {
    try {
      console.log("Delete", expenseId);
      await axios.delete(`http://localhost:8000/api/v1/expenses/remove/${expenseId}`, {
        withCredentials: true,
      });
      setLocalExpense((prev) => prev.filter(exp => exp._id !== expenseId));
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <Table>
      <TableCaption>A list of your recent expenses.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[150px]">Mark As Done</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {localExpense?.length === 0 ? (
          <TableRow>
            <TableCell colSpan={5} className="text-center">
              Add Your First Expense
            </TableCell>
          </TableRow>
        ) : (
          localExpense?.map((expense) => (
            <TableRow key={expense._id}>
              <TableCell className="font-medium">
                <input
                  type="checkbox"
                  checked={checkeditems[expense._id] || false}
                  onChange={() =>
                    handleCheckboxChange(expense._id)}
                />
              </TableCell>
              <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.description}</TableCell>
              <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.amount}</TableCell>
              <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.category}</TableCell>
              <TableCell className={`${expense.done ? 'line-through' : ''}`}>{expense.createdAt?.split("T")[0]}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button onClick={() => removeExpenseHandler(expense._id)} size="icon" className="rounded-full border text-red-600 border-red-600 hover:border-transparent" variant="outline"><Trash className="h-4 w-4" /></Button>
                  {/* <Button size="icon" className="rounded-full border text-red-600 border-red-600 hover:border-transparent" variant="outline"><Edit2 className="h-4 w-4" /></Button> */}
                  <UpdateExpense expense={expense} />
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={5} className="font-bold text-xl">Total</TableCell>
          <TableCell className="text-right font-bold text-xl">{totalAmount} ₹</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
export default ExpenseTable