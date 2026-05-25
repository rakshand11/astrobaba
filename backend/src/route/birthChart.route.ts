import { Router } from "express";
import { userMiddleware } from "../middleware/middleware.js";
import { getBirthChart } from "../controller/birthChart.controller.js";

export const birthChartRouter = Router()

birthChartRouter.get("/me", userMiddleware, getBirthChart)