import { Router } from "express" ;
import { getUser, getUsers } from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router() ;

userRouter.get('/' , getUsers)
userRouter.get('/:id' ,authMiddleware ,getUser)

export default userRouter ;