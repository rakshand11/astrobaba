import mongoose, { Schema } from "mongoose";

const planetSchema = {
    sign: { type: String, required: true },
    degree: { type: Number, required: true }
}

const birthChartSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true
    },
    planets: {
        sun: planetSchema,
        moon: planetSchema,
        mercury: planetSchema,
        venus: planetSchema,
        mars: planetSchema,
        jupiter: planetSchema,
        saturn: planetSchema
    },
    ascendant: planetSchema, //four outher personality how other see you 
    dateOfBirth: {
        type: Date,
        required: true
    }
}, { timestamps: true })

export const BirthChartModel = mongoose.model("birthChart", birthChartSchema)