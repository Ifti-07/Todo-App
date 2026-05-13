export const successResponse = (res, data, message = "success", statusCode = 200) => {
    res.status(statusCode).json({
        data,
        message,
        success: true,

    })
}

export const errorResponse = (res, message = "server error", statusCode = 500) => {
    res.status(500).json({
        success: false,
        message
    })
}