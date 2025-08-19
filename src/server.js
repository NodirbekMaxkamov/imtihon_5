import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import { mainRouter } from "./routes/main.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cookieParser())

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

app.use("/api",mainRouter)

async function bootstrap(){
    try{
        await mongoose.connect(process.env.dbUri)
        const PORT = process.env.PORT;
        app.listen(PORT, () => console.log(`Server is running on ${PORT}-port`));
    }catch(err){
        console.log("Database connection error",err)
    }
}
bootstrap();