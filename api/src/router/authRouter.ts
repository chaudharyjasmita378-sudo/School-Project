import { Router } from "express";
import AuthController from "../controller/AuthController";
import { IAuthController } from "../type/authType";
import { UserLoginSchema, UserProfileUpdateSchema } from "../validation-schema/AuthSchema";
import { UserRegisterSchema } from "../validation-schema/AuthSchema";
import bodyValidator from "../middleware/Validator";
import Auth from "../middleware/Auth";


const authRouter = Router(); 
const authCtrl : IAuthController = new AuthController() 

authRouter.post("/login",bodyValidator(UserLoginSchema), authCtrl.userLogin)
authRouter.post("/register", bodyValidator(UserRegisterSchema), authCtrl.userRegister) 

authRouter.get("/me", Auth(),authCtrl.getLoggedInUserProfile) 

authRouter.put("/:userId" , Auth() , bodyValidator(UserProfileUpdateSchema), authCtrl.updateMyProfile)

authRouter.delete("/:userId", Auth(["principal"]),authCtrl.deleteUser)

authRouter.get("/all-users",Auth(), authCtrl.getAllUsers)

authRouter.get("/:userId/detail", Auth(),authCtrl.getUserById)

export default authRouter     