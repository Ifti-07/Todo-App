import { validation, valid_status } from "../constants/index.js"
import { AppError } from "../utils/appError.js"

const isNonEmptyString = value => typeof value === 'string' && value.trim().length > 0


// export const validateCreateTodo = (req, res, next) => {
//     const { title, description, status } = req.body

//     if (!isNonEmptyString(title)) {
//         return next(AppError.badRequest("PLease provide a valid title"))
//     }

//     if (!isNonEmptyString(description)) {
//         return next(AppError.badRequest("PLease provide a valid description"))
//     }

//     if (title.length > validation.title_max_length) {
//         return next(AppError.badRequest(`title can not exceed ${validation.title_max_length} characters`))
//     }

//     if (status && !valid_status.includes(status)) {
//         return next(AppError.badRequest(`status code must be one of ${valid_status.join(",")}`))
//     }

//     next()
// }


export const validateCreateTodo = (req, res, next) => {
    const { title, description, status } = req.body

    if (typeof title !== 'string' || !title.trim()) {
        return next(AppError.badRequest('please provide a valid title'))
    }
    if (typeof description !== 'string' || !description.trim()) {
        return next(AppError.badRequest('please provide a valid description'))
    }
    if (title.length > validation.title_max_length) {
        return next(AppError.badRequest(`title cannot exceed ${validation.title_max_length}`))
    }
    if (status && !valid_status.includes(status)) {
        return next(AppError.badRequest(`status must be one of: ${valid_status.join(', ')}`))
    }

    req.validateData = {
        title: title.trim(),
        description,
        status
    }

    next()
}