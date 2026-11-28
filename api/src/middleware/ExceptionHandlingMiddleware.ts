import type{Request,Response, NextFunction } from "express";


const ExceptionHandlingMiddleware = (error:any , _req:Request, res:Response, _next:NextFunction) => {
// error handling Middleware
    let code = error.code || 500 ;
    let detail = error.details || error.detail || null;
    let message = error.message || "Application error.."

    res.status(code).json({
        error: detail,
        message:message,
        status:false,
    })
}

export default  ExceptionHandlingMiddleware;