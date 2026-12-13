import dotenv from "dotenv";

import dns from "node:dns";

// Fix MongoDB Atlas DNS resolution
dns.setServers([
    "1.1.1.1",
    "8.8.8.8"
]);

import express from "express";
import notesRouter from "../src/routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3456

app.use(
    cors({
        origin: "http://localhost:5173"
    })
);
app.use(express.json()); //middleware => this middleware will parse JSON bodies: req.body

//---simple custom middleware---
//app.use((req, res, next) => {
//    console.log(`Request method: ${req.method}. Request URL: ${req.url}.`);
//    next();
//})

app.use(rateLimiter);


app.use("/api/notes", notesRouter)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running on port: ", PORT);
    });
});
