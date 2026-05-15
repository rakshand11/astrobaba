import type { Request, Response } from "express";
import { fetchHoroscope } from "../services/horoscope.Service.js";

const VALID_SIGNS = [
    "aries", "taurus", "gemini", "cancer", "leo", "virgo",
    "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"
];

const VALID_PERIODS = ["daily", "weekly", "monthly"];

export const getHoroscope = async (req: Request, res: Response) => {
    try {
        const sign = (req.params.sign as String || "").toLowerCase();
        const period = (req.params.period as String || "").toLowerCase();

        if (!VALID_SIGNS.includes(sign)) {
            res.status(400).json({
                msg: `Invalid sign.`
            });
            return;
        }

        if (!VALID_PERIODS.includes(period)) {
            res.status(400).json({
                msg: `Invalid period. Must be daily, weekly or monthly.`
            });
            return;
        }

        const data = await fetchHoroscope(sign, period);

        res.status(200).json({
            msg: "Horoscope fetched successfully",
            sign,
            period,
            data
        });
        return;

    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export const getMyHoroscope = async (req: Request, res: Response) => {
    try {
        const user = (req as any).user;
        const period = (req.query.period as string || "daily").toLowerCase();

        if (!user.sunSign) {
            res.status(400).json({
                msg: "Please complete onboarding first."
            });
            return;
        }

        if (!VALID_PERIODS.includes(period)) {
            res.status(400).json({
                msg: "Invalid period. Must be daily, weekly or monthly."
            });
            return;
        }

        const data = await fetchHoroscope(user.sunSign, period);

        res.status(200).json({
            msg: "Your horoscope fetched successfully",
            sign: user.sunSign,
            period,
            data
        });
        return;

    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export const getAllHoroscopes = async (req: Request, res: Response) => {
    try {
        const period = (req.query.period as string || "daily").toLowerCase();

        if (!VALID_PERIODS.includes(period)) {
            res.status(400).json({
                msg: "Invalid period. Must be daily, weekly or monthly."
            });
            return;
        }

        const results = await Promise.allSettled(
            VALID_SIGNS.map((sign) => fetchHoroscope(sign, period))
        );

        const horoscopes = results.map((result, index) => ({
            sign: VALID_SIGNS[index],
            success: result.status === "fulfilled",
            data: result.status === "fulfilled" ? result.value : null
        }));

        res.status(200).json({
            msg: "All horoscopes fetched successfully",
            period,
            horoscopes
        });
        return;

    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        });
    }
};