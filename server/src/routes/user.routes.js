import express from "express";

import {
  createUser,
  loginUser,
  getUserProfile,
  dailyCheckIn,
  getLeaderboard,
} from "../controllers/user.controller.js";

const router = express.Router();

router.post("/register", createUser);
router.post("/login", loginUser);

router.get("/leaderboard/top", getLeaderboard);

router.get("/:userId", getUserProfile);
router.post("/:userId/check-in", dailyCheckIn);

export default router;