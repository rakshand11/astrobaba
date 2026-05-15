import type { Request, Response } from "express";
import { userModel } from "../model/user.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

const jwtSecret = process.env.JWT_SECRET || ""
export const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, password, email } = req.body
        const exisitingUser = await userModel.findOne({ email })
        if (exisitingUser) {
            res.status(401).json({
                msg: "User already exist please login"
            })
            return
        }
        if (password.length < 6 || password.length > 20) {
            res.status(400).json({
                msg: "Password should not exceed between 6 and 20 characters"
            })
            return
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            name: name,
            password: hashPassword,
            email: email
        })
        res.status(200).json({
            msg: "User created successfully",
        })
        return
    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            res.status(401).json({
                msg: "User dont have account , please register first"
            })
            return
        }
        if (password.length < 6 || password.length > 20) {
            res.status(400).json({
                msg: "Password should not exceed between 6 and 20 characters"
            })
            return
        }

        const passwordValidation = await bcrypt.compare(password, user.password)
        if (!passwordValidation) {
            res.status(401).json({
                msg: "Password is incorrect"
            })
            return
        }
        const token = jwt.sign({ userId: user._id }, jwtSecret, { expiresIn: "7d" })

        res.cookie("userToken", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 30 * 24 * 60 * 60 * 1000
        })
        res.status(200).json({
            msg: "Login successfull",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                onboardingComplete: user.onboardingComplete
            }

        })
        return
    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}

export const logoutUser = async (req: Request, res: Response) => {
    try {
        res.clearCookie("userToken", {
            httpOnly: true,
            sameSite: "none",
            secure: true
        });
        res.status(200).json({
            msg: "Logout successfull"
        })
        return
    } catch (error) {
        res.status(500).json({
            msg: "Internal server error"
        })
    }
}