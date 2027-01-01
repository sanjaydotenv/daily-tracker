import express from "express";
import cors from "cors";
import userRoutes from "../routes/user.routes.js";

const app = express();

// Middlewares
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://daily-tracker-1-o4fy.onrender.com",
    ],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Discipline Tracker API is Running!",
  });
});
app.use("/api/users", userRoutes);

export default app;
