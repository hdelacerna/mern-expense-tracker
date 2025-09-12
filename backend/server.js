import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js"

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

connectDB().then(() => {
    app.listen(port, () => {
        console.log(`server started on PORT: ${port}`);
    })
});