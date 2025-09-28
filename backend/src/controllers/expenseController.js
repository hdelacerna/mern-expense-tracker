import Expense from "../models/Expense.js";
import xlsx from "xlsx";

export const addExpense = async (req, res) => {
    const userId = req.user.id;
    const { icon, category, amount, date } = req.body || {};

    if (!category || !amount || !date) {
        return res.status(400).json({ message: "All fields are required." })
    }
    try {
        const newExpense = await Expense({
            userId, icon, category, amount, date: new Date(date)
        });

        await newExpense.save()

        res.status(201).json(newExpense)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const getAllExpense = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({
            userId
        }).sort({ date: -1 });

        res.json(expense);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = await Expense.find({
            userId
        }).sort({ date: -1 });

        const data = expense.map((item) => ({
            Category: item.category,
            Amount: item.amount,
            Date: item.date
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense");
        xlsx.writeFile(wb,'expense_details.xlsx');
        res.download('expense_details.xlsx');
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const deleteExpense = async (req, res) => {
    try {

        const { id } = req.params || {};
        if (!id) {
            return res.status(400).json({ message: "Expense not found" })
        }
        const expense = await Expense.findByIdAndDelete(id);
        if (!expense) {
            return res.status(400).json({ message: "Expense not found" })
        }
        return res.status(200).json({ message: "Expense deleted successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}