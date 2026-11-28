import mongoose from "mongoose";
const UserSchema = new mongoose.Schema(
  {
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    }, 
    password:{  
        type:String,
        required:true,  
    },
    role:{
        type:String,
        enum:["parent", "teacher", "student", "principal"],
        required:true
    }, 
    gender:{
        type:String,
        enum:["male", "female", "other"],
    },
    address:String,
    profileImage:String,
    bio:String,
    phone:String,
   
  }, 
  { 
    timestamps:true,
    autoCreate:true,
    autoIndex:true
  }
);

const UserModel = mongoose.model("Student"  , UserSchema)
export default UserModel