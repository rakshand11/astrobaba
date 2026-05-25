import { BirthChartModel } from "../model/birthChart.model.js";
import { calculateBirthChart } from "../utils/birthChart.js";
import { userModel } from "../model/user.model.js";

export const fetchBirthChart = async (userId: string) => {


    const existing = await BirthChartModel.findOne({ userId } as any)
    if (existing) {
        console.log("[Cache HIT] Birth chart found in DB")
        return existing
    }

    console.log("[Cache MISS] Calculating birth chart")
    const user = await userModel.findById(userId)


    if (!user || !user.dateOfBirth || !user.timeOfBirth || !user.placeOfBirth) {
        throw new Error("Please complete onboarding first")
    }


    const chartData = calculateBirthChart(
        user.dateOfBirth,
        user.timeOfBirth,
        user.placeOfBirth
    )


    const birthChart = await BirthChartModel.create({
        userId,
        planets: chartData.planets,
        ascendant: chartData.ascendant,
        dateOfBirth: user.dateOfBirth
    })

    return birthChart
}