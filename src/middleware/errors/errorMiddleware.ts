import type { Request, Response, NextFunction } from "express"
// error handling middleware

// error handler for when route not found
const notFound = (req: Request, res: Response, next: NextFunction)=>{
    const error = new Error(`Not Found - ${req.originalUrl}`)
    res.status(404)
    next(error)
}

// general error handler
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) =>{
    let statusCode = res.statusCode === 200 ? 500: res.statusCode
    let message = err.message

    res.status(statusCode).json({
        message,
        stack: process.env.NODE_ENV === 'production' ? 'Opps': err.stack
    })
}

export { notFound, errorHandler}