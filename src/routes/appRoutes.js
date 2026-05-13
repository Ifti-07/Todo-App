import { Router } from "express";
import { createTodo, getTodos } from "../controllers/todoControllers.js";
import { validateCreateTodo } from "../middlewares/validateTodo.js";

const router = Router()

//Todo Routes create"
router.get("/", (_, res) => {
    res.send("App is running....")
})

export const appRoutes = router