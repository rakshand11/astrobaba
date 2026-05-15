import { Router } from "express";
import { completeOnboarding, getProfile } from "../controller/onboarding.controller.js";
import { userMiddleware } from "../middleware/middleware.js";

const onboardingRouter: Router = Router();

onboardingRouter.post("/", userMiddleware, completeOnboarding);
onboardingRouter.get("/profile", userMiddleware, getProfile);

export default onboardingRouter;