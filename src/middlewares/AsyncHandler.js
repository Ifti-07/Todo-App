// Wait for the data to be fetched before sending the response
export const asyncHandler = fn => {
    return async (req, res, next) => {
        try 
        {
            await fn(req, res, next)
        } 
        catch (error) 
        {
            next(error)
        }
    }
}