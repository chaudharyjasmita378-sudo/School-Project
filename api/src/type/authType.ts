import type {Request, Response, NextFunction } from "express"; 

export interface IAuthController {
    userLogin (req:Request, res:Response, next:NextFunction):void;
    userRegister (req:Request , res:Response, next:NextFunction) : void;
    getLoggedInUserProfile (req:Request, res:Response, next:NextFunction):void;
    updateMyProfile(req:Request, res:Response, next:NextFunction):void;
    deleteUser(req:Request, res:Response, next:NextFunction):void;
    getAllUsers(req:Request, res:Response, next:NextFunction):void;
     getUserById(req:Request, res:Response, next:NextFunction):void;
     
}     