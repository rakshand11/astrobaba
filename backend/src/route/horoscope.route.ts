import { Router } from "express";
import {
    getHoroscope,
    getMyHoroscope,
    getAllHoroscopes
} from "../controller/horoscope.controller.js";
import { userMiddleware } from "../middleware/middleware.js";

const horoscopeRouter: Router = Router();

horoscopeRouter.get("/me", userMiddleware, getMyHoroscope);
horoscopeRouter.get("/all", userMiddleware, getAllHoroscopes);
horoscopeRouter.get("/:sign/:period", getHoroscope);

export default horoscopeRouter;