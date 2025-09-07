
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/database";



dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
connectDb();




const port = process.env.PORT || 6002

app.listen(port, () => {
    console.log("Server is running at port: ", port);
})