import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database";
import errorHandler from "./middleware/errorHandler";
import authRouter from "./routes/auth";
import todoRouter from "./routes/todos";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDB();

// Routes
app.use("/api/auth", authRouter);
app.use("/api/todos", todoRouter);

// Health check endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Todo API is running successfully",
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);
});
