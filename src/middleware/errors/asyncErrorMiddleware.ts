import type { Request, Response, NextFunction, RequestHandler } from "express"

// async error handler for catching async

const asyncHandler = (fn: RequestHandler) => (req:Request, res: Response, next: NextFunction) => {
    return Promise.resolve(fn(req, res, next)).catch(next)
}

export default asyncHandler