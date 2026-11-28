import type { Request, Response, NextFunction } from "express";
import { JwtSecret } from "../config/AppConfig";
import JWT from "jsonwebtoken";
import UserModel from "../models/UserModel";

export type AllowedRolesType = Array<"principal" | "teacher" | "student" | "parent"> | null;
const Auth = (allowedRoles: AllowedRolesType = null) =>{
    return async (req:Request, _res:Response, next:NextFunction)=>{
        try{
            let token = req.headers['authorization'] ?? null;
            if(!token){
                next({code:401, message:"Login required",})
            }else{
                token = token.replace("Bearer ", "");
                const data = JWT.verify(token, JwtSecret as string);
 
                const userDetail = await UserModel.findOne({_id:data.sub});
                if(!userDetail){
                    throw {code:401, message:"User not found"} 
                }else{
                    if(
                        (allowedRoles && allowedRoles.includes(userDetail.role)) ||
                        !allowedRoles || 
                        userDetail.role === "principal"
                    
                    ){
                        // @ts-expect-error and loggedInUser dynamically  to req
                        req.loggedInUser = {
                          id:userDetail._id,
                          email:userDetail.email, 
                          name:userDetail.name,
                          role:userDetail.role, 
                          gender:userDetail.gender,
                          address:userDetail.address,
                          bio:userDetail.bio,
                          profileImage:userDetail.profileImage,
                          createdAt:userDetail.createdAt,
                          updatedAt:userDetail.updatedAt
                        }
                        next()
                    }else {
                        throw{code :403, message:"User not allowed to access this resource"}

                    }
                }
            }

        }
        catch(exception){
            if(
                exception instanceof JWT.JsonWebTokenError || 
                exception instanceof JWT.TokenExpiredError 
            ){
                next({code:401, message:exception.message});
            }else{ 
                next(exception)
            }
        }
    } 
}
export default Auth;