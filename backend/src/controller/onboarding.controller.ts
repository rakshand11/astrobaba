import type { Request, Response } from "express";
import { userModel } from "../model/user.model.js";
import { getSunSign } from "../utils/sunSign.js";

export const completeOnboarding = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user._id;
        const { dateOfBirth, timeOfBirth, placeOfBirth } = req.body;

        if (!dateOfBirth) {
            res.status(400).json({
                msg: "Date of birth is required."
            });
            return;
        }

        if (!timeOfBirth) {
            res.status(400).json({
                msg: "Time of birth is required."
            });
            return;
        }

        if (!placeOfBirth) {
            res.status(400).json({
                msg: "Place of birth is required."
            });
            return;
        }

        const dob = new Date(dateOfBirth);

        if (isNaN(dob.getTime())) {
            res.status(400).json({
                msg: "Invalid date of birth format. Use YYYY-MM-DD."
            });
            return;
        }

        const sunSign = getSunSign(dob);

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            {
                dateOfBirth: dob,
                timeOfBirth,
                placeOfBirth,
                sunSign,
                onboardingComplete: true
            },
            { new: true }
        ).select("-password -refreshToken");

        if (!updatedUser) {
            res.status(404).json({
                msg: "User not found."
            });
            return;
        }

        res.status(200).json({
            msg: "Onboarding completed successfully",
            user: updatedUser
        });
        return;

    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        });
    }
};

export const getProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user._id;

        const user = await userModel.findById(userId)
            .select("-password -refreshToken");

        if (!user) {
            res.status(404).json({
                msg: "User not found."
            });
            return;
        }

        res.status(200).json({
            msg: "Profile fetched successfully",
            user
        });
        return;

    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        });
    }
};