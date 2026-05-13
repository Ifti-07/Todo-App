// AppError class to handle application-specific errors 
//Deepseek e details ache

export class AppError extends Error {
    constructor(message, statusCode) {
        super(message)
        this.statusCode = statusCode
        this.isOperational = true

        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor)
        }
    }


    static badRequest(message =  "bad request") {
        return new AppError(message, 400)
    }
} 