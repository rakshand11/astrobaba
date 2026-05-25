import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import { userRouter } from "./route/user.route.js"
import horoscopeRouter from "./route/horoscope.route.js"
import onboardingRouter from "./route/onboarding.route.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import { birthChartRouter } from "./route/birthChart.route.js"
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

const connectToDB = async () => {
    try {
        const mongo_uri = process.env.MONGO_URI || ""
        await mongoose.connect(mongo_uri)
        console.log("server is connected to database")
    } catch (error) {
        console.log("server is not connected to database", error)
    }
}

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


connectToDB()

app.use(cookieParser());
app.use(express.json())
app.use("/api/user", userRouter)
app.use("/api/horoscope", horoscopeRouter)
app.use("/api/onboarding", onboardingRouter)
app.use("/api/birthChart", birthChartRouter)
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})