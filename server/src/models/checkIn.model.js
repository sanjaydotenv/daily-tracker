import mongoose from "mongoose";

const checkInSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        date: {
            type: String,
            required: true
        },

        points: {
            type: Number,
            default: 10
        },

        checkedInAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// One check-in per user per day
checkInSchema.index(
    {
        userId: 1,
        date: 1
    },
    {
        unique: true
    }
);

const CheckIn = mongoose.model("CheckIn", checkInSchema);

export default CheckIn;