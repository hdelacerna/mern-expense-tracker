import Income from "../models/Income.js";
import xlsx from "xlsx";

export const addIncome = async (req, res) => {
    const userId = req.user.id;
    const { icon, source, amount, date } = req.body || {};

    if (!source || !amount || !date) {
        return res.status(400).json({ message: "All fields are required." })
    }
    try {
        const newIncome = await Income({
            userId, icon, source, amount, date: new Date(date)
        });

        await newIncome.save()

        res.status(201).json(newIncome)
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const getAllIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({
            userId
        }).sort({ date: -1 });

        res.json(income);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const downloadIncomeExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.find({
            userId
        }).sort({ date: -1 });

        const data = income.map((item) => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Income");
        xlsx.writeFile(wb,'income_details.xlsx');
        res.download('income_details.xlsx');
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}

export const deleteIncome = async (req, res) => {
    try {

        const { id } = req.params || {};
        if (!id) {
            return res.status(400).json({ message: "Income not found" })
        }
        const income = await Income.findByIdAndDelete(id);
        if (!income) {
            return res.status(400).json({ message: "Income not found" })
        }
        return res.status(200).json({ message: "Income deleted successfully" })
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" })
    }
}