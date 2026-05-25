import type { Request, Response } from "express";
import { fetchBirthChart } from "../services/birthChart.service.js";

export const getBirthChart = async (req: Request, res: Response) => {
    try {

        const userId = (req as any).user._id

        const birthChart = await fetchBirthChart(userId)

        res.status(200).json({
            msg: "Birth chart fetched successfully",
            data: birthChart
        })
        return

    } catch (error: any) {

        if (error.message === "Please complete onboarding first") {
            res.status(400).json({
                msg: error.message
            })
            return
        }

        res.status(500).json({
            msg: "Internal server error"
        })
    }
}