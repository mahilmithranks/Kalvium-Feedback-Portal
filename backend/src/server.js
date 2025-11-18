import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import "./config/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Kalvium Feedback Portal Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
