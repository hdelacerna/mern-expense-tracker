import jwt from "jsonwebtoken"
import User from "../models/User.js";


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1h" })
}

export const registerUser = async (req, res) => {
    const { fullName, email, password, profileImageUrl } = req.body || {};

    if (!fullName || !email || !password) {
        res.status(400).json({ message: "All fields are required." })
    }
    try {
        const user = await User.create({
            fullName, email, password, profileImageUrl
        });

        res.status(201).json({
            id: user._id,
            user,
            token: generateToken(user._id)
        })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}
export const loginUser = async (req, res) => {
    try {
        res.status(200).json({ message: "" })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}
export const getUserInfo = async (req, res) => {
    try {
        res.status(200).json({ message: "" })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}