import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { userModel } from "../model/user.model.js";
dotenv.config()

interface jwtPayload {
    userId: string
}

declare global {
    namespace Express {
        interface Request {
            user?: any;
            userId?: string;
        }
    }
}

export const userMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const token = req.cookies.userToken
        if (!token) {
            res.status(401).json({
                msg: "Token not found"
            })
            return
        }
        const jwtSecret = process.env.JWT_SECRET || ""
        const decoded = jwt.verify(token, jwtSecret) as jwtPayload
        const user = await userModel.findById(decoded.userId)
        if (!user) {
            res.status(401).json({
                msg: "User not found"
            })
            return
        }
        req.user = user
        req.userId = decoded.userId
        next()
    } catch (error) {
        res.status(401).json({
            msg: "Invalid or expired token"
        })
        return
    }

}