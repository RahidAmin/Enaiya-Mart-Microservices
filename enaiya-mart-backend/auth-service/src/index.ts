
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import connectDb from "./config/database";
import { user } from "./models/users";




dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDb();

app.post("/api/register", async (req, res) => {
    try {
        const { userName, email, password } = req.body;
        const exist = await user.findOne({ email: email });
        if (exist) {
            return res.status(400).json({ message: "Email is already used" })
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log("only Password: ", password);
        console.log("hashed password: ", hashedPassword);
        const newUser = new user({ userName, email, password: hashedPassword });
        await newUser.save();
        res.send({ message: "User Successfully added" })
    } catch (error) {
        res.status(500).json({ error: "Server error" })
    }

})

app.post("/api/login", async (req, res) => {

    try {
        const { email, password } = req.body;
        const loginUser = await user.findOne({ email: email });
        if (!loginUser) {
            return res.status(400).json({ message: "Invalid email" });
        }
        const isMatch = await bcrypt.compare(password, loginUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: loginUser._id }, process.env.JWT_SECRET_KEY as string, { expiresIn: "1d" })
        res.json({ token });
    } catch (error) {
        res.status(500).json({ error: "Login Error" })
    }



})




const port = process.env.PORT || 6002

app.listen(port, () => {
    console.log("Server is running at port: ", port);
})