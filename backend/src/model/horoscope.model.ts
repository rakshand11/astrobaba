import mongoose, { Schema } from "mongoose";

const horoscopeCacheSchema = new Schema({
    sign: {
        type: String,
        required: true,
        lowercase: true,
        enum: [
            "aries", "taurus", "gemini", "cancer", "leo", "virgo",
            "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
        ]
    },
    period: {
        type: String,
        required: true,
        enum: ["daily", "weekly", "monthly"]
    },
    dateKey: {
        type: String,
        required: true
    },
    data: {
        type: Object,
        required: true
    },
    fetchedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true })

horoscopeCacheSchema.index({ sign: 1, period: 1, dateKey: 1 }, { unique: true })
horoscopeCacheSchema.index({ fetchedAt: 1 }, { expireAfterSeconds: 86400 })

export const HoroscopeCacheModel = mongoose.model("horoscopeCache", horoscopeCacheSchema)