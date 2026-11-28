import Logo from "../../assets/images/logo2.png";
//import { useState, type BaseSyntheticEvent } from "react";
import { FormInput, FormSelect } from "../../components/Common/formInput";
import { BackToHome } from "../../components/Common/BackToHome";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import { useNavigate } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { toast } from "sonner";
import { useEffect } from "react";


export interface ICredentials {
  email: string;
  password: string;
  role: string;
} 

const LoginDTO = z.object({
  email: z.email().nonempty("Email is required").nonoptional(),
  password: z.string().nonempty("Password is required").nonoptional(),
  role: z.string().nonempty("Please select your role").nonoptional(),
})

export default function LoginForm() { 

  //  const navigate = useNavigate()
    const {loggedInUser} = useAuth();

    useEffect(() =>{
        if (loggedInUser){
            toast.info("You are already logged in.")
            if(loggedInUser.role === 'principal'){
              navigate('/principal');
            }else if (loggedInUser.role === 'teacher'){
              navigate('/teacher');
            }else if (loggedInUser.role === 'parent'){
              navigate('/parent')
            }else{ 
              navigate('/student')
            }
        }
    },[])
    
  const { handleSubmit, control ,formState:{errors} } = useForm<ICredentials>({
    defaultValues: {
      email: "",
      password: "",
      role: "",
    }, 
    resolver:zodResolver(LoginDTO)
  });


  const {login} = useContext(AuthContext)
  const navigate = useNavigate();
  
  const handleLoginSubmit = async (data: ICredentials) => {
    try{
     const userDetail = await login (data);
     console.log(userDetail)
     if (data.role === "principal"){
      return navigate('/principal')
     }
     else if (data.role === "teacher"){
      return navigate('/teacher')
     }
    else if (data.role === "parent"){
      return navigate('/parent')
     }
     else{
       return navigate('/student')
     }
    }catch (exception) {
      console.log({exception})
      toast.error("Errro while login")

    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(handleLoginSubmit)}
        className="h-screen w-full bg-gray-800 flex items-center justify-center "
      >
        <div>
          <img src={Logo} alt="Logo" className="h-50 w-50  ml-30 " />
          <p className="text-white text-center text-lg font-mono">
            Welcome Back! <br></br>Please sign in to access your account.
          </p>
        </div>
 
        <div className="flex flex-col gap-4">
          <div className="h-105 w-100 bg-white rounded-lg shadow-lg ml-30  ">
            <div>
              <h1 className="text-3xl font-bold text-center  ">Login</h1>

              <FormInput type="email" name="email" handler={control}  errMsg={errors?.email?.message} />
              <FormInput type="password" name="password" handler={control}  errMsg={errors?.password?.message} />

              <FormSelect
                name="role"
                handler={control}
                placeholder="Select Role"
                errMsg={errors?.role?.message}
                options={[
                  { value: "principal", label: "Principal" },
                  { value: "teacher", label: "Teacher" },
                  { value: "student", label: "Student" },
                  { value: "parent", label: "Parent" },
                ]}
              />

              <button type="submit" className="h-10 w-80 mt-5 ml-10 bg-gray-800 text-white rounded-lg hover:bg-amber-400 hover:text-black">
                Login
              </button>
              <button type="button" className="h-10 w-80 mt-5 ml-10 bg-red-800 text-white rounded-lg hover:bg-amber-400 hover:text-black">
                Cancel
              </button>
            </div>
          </div>

          <BackToHome to="/" label="Back to Home" />
        </div>
      </form>
    </>
  );
}



