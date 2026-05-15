import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    refreshToken: {
        type: String,
        default: null
    },
    dateOfBirth: {
        type: Date,
        default: null
    },
    timeOfBirth: {
        type: String,
        default: null
    },
    placeOfBirth: {
        type: String,
        default: null
    },
    sunSign: {
        type: String,
        lowercase: true,
        enum: [
            "aries", "taurus", "gemini", "cancer", "leo", "virgo",
            "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces", null
        ],
        default: null
    },
    onboardingComplete: {
        type: Boolean,
        default: false
    }

}, { timestamps: true })

export const userModel = mongoose.model("user", userSchema)