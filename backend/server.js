import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";

// Load environment variables from .env file
dotenv.config();

const app = express();

// Enable CORS so frontend can communicate with backend
app.use(cors());

// Parse incoming JSON data
app.use(express.json());

// Register authentication routes
app.use("/api/auth", authRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
