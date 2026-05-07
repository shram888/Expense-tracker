import React from "react"
import Navbar from "../Navbar"
import CreateExpense from "../CreateExpense"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDispatch } from "react-redux"
import { setcategory,setMarkAsDone } from "@/redux/expenseSlice"
import ExpenseTable from "../ExpenseTable"
import useGetExpenses from "@/hooks/useGetExpenses"

const Home = () => {
    useGetExpenses();
    const dispatch = useDispatch();
    const changeCategoryHandler = (value) => {
        dispatch(setcategory(value));
    }
    const changeDoneHandler = (value) => {
         dispatch(setMarkAsDone(value));
    }
    return (
        <div>
            <Navbar />
            <div className='max-w-6xl mx-auto mt-6'>
                <div className="flex items-center justify-between mb-5">
                    <h1>Expense </h1>
                    <CreateExpense />
                </div>
                <div className="flex items-center gap-2 my-5">
                    <h1 className="'font-medium text-lg"> Filter By:</h1>
                    <Select onValueChange={changeCategoryHandler}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent position ="popper" side="bottom">
                            <SelectGroup>
                                <SelectItem value="rent">Rent</SelectItem>
                                <SelectItem value="food">Food</SelectItem>
                                <SelectItem value="salary">Salary</SelectItem>
                                <SelectItem value="shopping">Shopping</SelectItem>
                                <SelectItem value="all">All</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>

                    <Select onValueChange={changeDoneHandler}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Mark As" />
                        </SelectTrigger>
                        <SelectContent position ="popper" side="bottom">
                            <SelectGroup>
                                <SelectItem value="done">Done</SelectItem>
                                <SelectItem value="undone">Undone</SelectItem>
                                <SelectItem value="both">Both</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                </div>
                <ExpenseTable/>
            </div>
        </div>
    )
}

export default Home
