import express from "express";
import { addExpense, getAllExpenses, markAsDoneOrUndone, RemoveExpense, updateExpense } from "../controllers/expense.controller.js";
import isAuthenticated from "../middleware/isAuthenticted.js";

const router = express.Router();

router.route("/add").post(isAuthenticated, addExpense);
router.route("/getAll").get(isAuthenticated, getAllExpenses);
router.route("/remove/:id").delete(isAuthenticated, RemoveExpense);
router.route("/update/:id").put(isAuthenticated, updateExpense);
router.route("/:id/done").put(isAuthenticated, markAsDoneOrUndone);


export default router;

