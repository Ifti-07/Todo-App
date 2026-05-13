import { Router } from "express";
import { createTodo } from "../controllers/todoControllers.js";

const router = Router()

//Create Todo Routes for todo manager app

router.post("/create", createTodo)

export const todoRoutes = router