import type {Request, Response, NextFunction } from "express"; 
import { IAuthController } from "../type/authType"; 
import bcrypt from "bcryptjs";
import UserModel from "../models/UserModel";
import { IUser } from "../type/UserType";
import jwt from "jsonwebtoken";
import { JwtSecret } from "../config/AppConfig"; 



class AuthController implements IAuthController {  

   async userRegister  (req:Request, res:Response , next:NextFunction)  { 
      try{
         const data  =req.body;

        data.password = bcrypt.hashSync(data.password,12);

       const userObj = new UserModel(data); 
       await userObj.save();   

       res.json({  
        data:{  
            id:userObj._id,
            email:userObj.email, 
            name:userObj.name,
            role:userObj.role, 
            gender:userObj.gender,
            address:userObj.address,
            profileImage:userObj.profileImage,
            bio:userObj.bio,
            createdAt:userObj.createdAt,
            updatedAt:userObj.updatedAt 
        }as unknown as IUser, 
        message: "Registration successful" , 
        status:true,
       })
      } 
      catch(exception:any){
        next(exception)
      }

    }

    userLogin = async (req:Request, res:Response , next:NextFunction) => { 
      try{

        const {email, password ,role} = req.body;

        const userDetail = await UserModel.findOne({
          email:email,
          role:role
        })

        if(!userDetail){
          throw{code:422, message:"User not registered "}
        }
        else{
            if(!bcrypt.compareSync(password, userDetail.password)){
              throw{code:422 , message:"Credentials does not match"}
            }else{
              const token = jwt.sign({sub:userDetail._id},JwtSecret as string,{
                expiresIn:"1d"
              }) 
              res.json({
                data:token,
                message:"User Login",
                status:true
              })
              

            }
        }

      }  
      catch (exception){
        next (exception)
      }

    }

    async getLoggedInUserProfile(req:Request, res:Response, _next:NextFunction){
      // @ts-expect-error and loggedInUser dynamically  to req
      let loggedInUserProfile =req.loggedInUser;
      res.json({
        data:loggedInUserProfile,
        message:"Your profile",
        status : true 
        
      })
    }

    async updateMyProfile(req:Request & {loggedInUser :IUser}, res:Response, next:NextFunction){
      try{
        const data = req.body;
        const loggedInUser = req.loggedInUser;;

        let userDetail = await UserModel.findById(req.params.userId ,{new:true});
        if(!userDetail){
          throw{code:422, message:"User not found"}
        }

        if(loggedInUser?.role === "principal" || userDetail._id.equals(loggedInUser?._id as string)){

          userDetail = await UserModel.findByIdAndUpdate(userDetail._id,data )
          res.json({
            data:{
            _id:userDetail?._id,
            email:userDetail?.email, 
            name:userDetail?.name,
            role:userDetail?.role, 
            gender:userDetail?.gender,
            address:userDetail?.address,
            profileImage:userDetail?.profileImage,
            bio:userDetail?.bio,
            createdAt:userDetail?.createdAt,
            updatedAt:userDetail?.updatedAt 

            }as unknown as IUser,
            message:"Register data", 
            status:true,
          });

        }else{
          throw{code:403, message:"You  don't have permission to access this request."}
        }
      }catch(exception){
        next(exception)
      }
    }


    async deleteUser(req: Request &{loggedInUser:IUser}, res: Response, next: NextFunction):Promise<void> {
      try{
        const userId = req.params.userId;  
        const loggedInUser = req.loggedInUser

        const userDetail = await UserModel.findById(userId);
        if(userDetail?._id.equals(loggedInUser._id as string)){
          throw{code:422, message :"you are not allowed to delete you own account"}
        }
        if(!userDetail){
          throw{code:404, message:"User not found"}
        }else{
          const del = await UserModel.findByIdAndDelete(userId);
          res.json({
            data:null,
            status:true,
            message:"User deleted successfully"
          })
        }

      }
      catch(exception){
        next(exception)
      }
    }

    async getAllUsers(req: Request &{loggedInUser:IUser}, res: Response, next: NextFunction):Promise <void> {
      try{
        const filter = {
          _id:{ $ne: req.loggedInUser?._id}
        }
        const userList = await UserModel.find(filter);
        res.json({
          data:userList,
          status:true,
          Message:"User List"
        })
      }catch(exception){
        next(exception)
      }
    }


    async getUserById(req: Request &{loggedInUser:IUser}, res: Response, next: NextFunction):Promise<void> {
      try{
         const filter = {
          _id:req.params.userId
        }
        const userList = await UserModel.findOne(filter);
        res.json({
          data:userList,
          status:true,
          Message:"User Detail by Id"
        })
      }catch(exception){
        next(exception)
      }
      
    }
}

export default AuthController;