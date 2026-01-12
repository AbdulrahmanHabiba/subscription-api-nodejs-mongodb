import { Router } from "express";
import { createSubscription, getUserSubscription } from "../controllers/subscription.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const subscriptionRouter = Router() ;

subscriptionRouter.get("/:id" ,authMiddleware ,getUserSubscription)

subscriptionRouter.post("/" ,authMiddleware ,createSubscription)

export default subscriptionRouter;