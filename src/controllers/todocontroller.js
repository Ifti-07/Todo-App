import { asyncHandler } from "../middlewares/asyncHandler.js"
import { Todo } from "../models/todoModel.js"
import { successResponse } from "../utils/apiResponse.js"

const buildFilterQuery = ({ status, search }) => {
    const query = {}

    if(status?.trim()) query.status = status
    if(search?.trim()) query.title = {$regex: search, $options:'i'}

    return query

}

export const createTodo = asyncHandler(async (req, res) => {
    // const { title, description, status } = req.body

    const todo = await Todo.create(req.validateData)

    successResponse(res, todo, "Todo created successfully", 201)
})

export const getTodos = asyncHandler(async (req, res) => {

    const { } = req.query


    const todos = await Todo.find()

    successResponse(res, todos, "Todo fetched successfully", 200)

})