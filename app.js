import express from "express"
import { PORT } from "./config/env.js"
import connectToDatabase from "./database/mongodb.js"
import errorMiddleware from "./middlewares/error.middleware.js"
import arcjetMiddleware from "./middlewares/arject.middleware.js"
import cookieParser from "cookie-parser"

import userRouter from "./Routes/user.routes.js"
import authRouter from "./Routes/auth.routes.js"
import subscriptionRouter from "./Routes/subscription.routes.js"


const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser())

app.use(arcjetMiddleware)

app.use('/api/v1/users'  ,userRouter)
app.use("/api/v1/auth" ,authRouter)
app.use("/api/v1/subscription" ,subscriptionRouter)

app.use(errorMiddleware)

app.listen(PORT,async()=>{
     console.log(`Running on localhost:${PORT}`)
     await connectToDatabase()
    })

export default app