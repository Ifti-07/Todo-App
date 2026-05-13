import express from "express"
import { appRoutes } from "./routes/appRouters.js"
import { todoRoutes } from "./routes/todoRoutes.js"
export const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use('/api', appRoutes)
app.use("/api/todos", todoRoutes)