import User from "../models/user.model.js";
import CheckIn from "../models/checkIn.model.js";

// Get Indian Date
const getTodayDate = () => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

// Calculate Date Difference
const getDateDifference = (date1, date2) => {
  const firstDate = new Date(`${date1}T00:00:00Z`);
  const secondDate = new Date(`${date2}T00:00:00Z`);

  return Math.round((secondDate - firstDate) / (1000 * 60 * 60 * 24));
};

// REGISTER USER
export const createUser = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 30) {
      return res.status(400).json({
        success: false,
        message: "Name must be between 2 and 30 characters",
      });
    }

    const existingUser = await User.findOne({
      name: trimmedName,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This name is already registered. Please login.",
      });
    }

    const user = await User.create({
      name: trimmedName,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        _id: user._id,
        name: user.name,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This name is already registered.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    const trimmedName = name.trim();

    const user = await User.findOne({
      name: trimmedName,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Account not found. Please register first.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        totalPoints: user.totalPoints,
        currentStreak: user.currentStreak,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET USER PROFILE
export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const today = getTodayDate();

    const checkedInToday = user.lastCheckInDate === today;

    let currentStreak = user.currentStreak;

    if (user.lastCheckInDate) {
      const difference = getDateDifference(user.lastCheckInDate, today);

      if (difference > 1) {
        currentStreak = 0;
      }
    }

    return res.status(200).json({
      success: true,

      user: {
        ...user.toObject(),
        currentStreak,
      },

      checkedInToday,
      today,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DAILY CHECK-IN
export const dailyCheckIn = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const today = getTodayDate();

    // Already checked in today?
    if (user.lastCheckInDate === today) {
      return res.status(400).json({
        success: false,
        message: "Already checked in today!",
      });
    }

    let newStreak = 1;

    if (user.lastCheckInDate) {
      const difference = getDateDifference(user.lastCheckInDate, today);

      if (difference === 1) {
        newStreak = user.currentStreak + 1;
      } else {
        newStreak = 1;
      }
    }

    const checkInTime = new Date();

    // Create check-in record
    try {
      await CheckIn.create({
        userId: user._id,
        date: today,
        points: 10,
        checkedInAt: checkInTime,
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: "Already checked in today!",
        });
      }

      throw error;
    }

    // Update User
    user.totalPoints += 10;
    user.currentStreak = newStreak;
    user.lastCheckInDate = today;
    user.lastCheckInAt = checkInTime;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Check-in successful!",

      data: {
        currentStreak: user.currentStreak,
        totalPoints: user.totalPoints,
        earnedPoints: 10,
        lastCheckInDate: today,
        lastCheckInAt: checkInTime,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET TOP 20 LEADERBOARD
export const getLeaderboard = async (req, res) => {
  try {
    const today = getTodayDate();

    const users = await User.find()
      .select(
        "name totalPoints currentStreak lastCheckInDate lastCheckInAt createdAt",
      )
      .lean();

    // Calculate actual streak
    const leaderboard = users.map((user) => {
      let currentStreak = user.currentStreak;

      if (user.lastCheckInDate) {
        const difference = getDateDifference(user.lastCheckInDate, today);

        if (difference > 1) {
          currentStreak = 0;
        }
      }

      return {
        ...user,
        currentStreak,
      };
    });

    // Sort leaderboard
    leaderboard.sort((a, b) => {
      // Priority 1: Higher streak
      if (b.currentStreak !== a.currentStreak) {
        return b.currentStreak - a.currentStreak;
      }

      // Priority 2: Today's first check-in
      const aCheckedToday = a.lastCheckInDate === today;
      const bCheckedToday = b.lastCheckInDate === today;

      if (aCheckedToday && bCheckedToday) {
        return new Date(a.lastCheckInAt) - new Date(b.lastCheckInAt);
      }

      // Priority 3: Higher total points
      if (b.totalPoints !== a.totalPoints) {
        return b.totalPoints - a.totalPoints;
      }

      // Priority 4: Older account
      return new Date(a.createdAt) - new Date(b.createdAt);
    });

    return res.status(200).json({
      success: true,
      totalUsers: leaderboard.length,
      leaderboard: leaderboard.slice(0, 20),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
