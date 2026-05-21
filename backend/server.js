import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

import productRoutes from "./routes/productsRoutes.js";
import cartRoutes from "./routes/cart.js";
import authRoutes from "./routes/authRoutes.js";
import addressRoutes from "./routes/address.js";
import orderRoutes from './routes/order.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database
connectDB();

// Routes
app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/address",addressRoutes);
app.use("/api/order",orderRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

// Port
const PORT = process.env.PORT || 5001;

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});