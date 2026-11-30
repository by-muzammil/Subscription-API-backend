import express from 'express';
import {Port} from './config/env.js'
import userRouter from "./Routes/Users-Route.js";
import authRouter from "./Routes/auth-route.js";
import subcriptionRouter from "./Routes/subscription_Route.js";
import connectToDatabase from './DataBase/mongoDb.js';
import errorMiddleware from './Middlewares/error-handling-middleware.js';
import cookieParser from 'cookie-parser'
import arcjetMiddleware from './Middlewares/arcjet.middleware.js';
import workFlowRouter from './Routes/workFlowsRoute.js';
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser())
app.use(arcjetMiddleware)
// Routes
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/users', userRouter)
app.use('/api/v1/subscriptions', subcriptionRouter)
app.use('/api/v1/workflows',workFlowRouter)
// Middlewares

app.use(errorMiddleware)

app.get('/', (req, res) => {
    res.send('Welcome to Subcription Tracker API')
})
app.listen(Port, async () => {
    console.log(`Subcription Tracker API is running on localhost server: ${Port}`)
    await connectToDatabase();
})

export default app;