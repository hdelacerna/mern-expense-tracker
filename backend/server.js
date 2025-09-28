import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js"
import incomeRoutes from "./src/routes/incomeRoutes.js"
import expenseRoutes from "./src/routes/expenseRoutes.js"
import dashboardRoutes from "./src/routes/dashboardRoutes.js"
import { fileURLToPath } from "url";

// Recreate __filename and __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express()

app.use(
    cors({
        origin: process.env.CLIENT_URL || "*",
        methods : ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type","Authorization"]
    })
);
app.use(express.json());


const port = process.env.PORT || 5000;

// routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/income", incomeRoutes)
app.use("/api/v1/expense", expenseRoutes)
app.use("/api/v1/dashboard", dashboardRoutes)

// serve uploads folder
app.use("/uploads", express.static(path.join(__dirname,"uploads")));

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`server started on PORT: ${port}`);
    })
});