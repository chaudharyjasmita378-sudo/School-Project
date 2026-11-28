//import type { BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { FormInput, FormSelect} from "../Common/formInput"
import {z} from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosInstance from "../../config/axiosConfig";
import { toast } from "sonner";
import { useNavigate } from "react-router";


export interface ICreateForm{
    heading: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    passwordPlaceholder: string;
   // imagePlaceholder :string;
   // handleInputChange : (ev:BaseSyntheticEvent) => void;

} 

export interface IRegisterForm {
  name:string;
  email: string;
  password: string;
  role: string;
} 

const RegisterDTO = z.object({
   name:z.string ().nonempty("Name is required").nonoptional(),
  email: z.email().nonempty("Email is required").nonoptional(),
  password: z.string().nonempty("Password is required").nonoptional(),
  role: z.string().nonempty("Please select your role").nonoptional(),
})

export default function CreateForm({heading , namePlaceholder, emailPlaceholder , passwordPlaceholder}:Readonly<ICreateForm>){

      const { handleSubmit, control  } = useForm<IRegisterForm>({
        defaultValues: {
          name:"", 
          email: "",
          password: "",
          role: "",
        }, 
        resolver:zodResolver(RegisterDTO)
      });
   // const { control } = useForm();

 const navigate = useNavigate()
   const SubmitForm= async (data: IRegisterForm) => {
    try{
        const response = await axiosInstance.post('/auth/register',data ,{
           headers: {
            "Content-Type": "application/json"
           }
        })
        console.log(response.data)
        toast.success("Account has been registered Successfully")
        if (data.role == "student"){
          navigate("/principal/students")
        }else  if (data.role == "teacher"){
          navigate("/principal/teachers")
        }else  if (data.role == "parent"){
          navigate("/principal/parents") 
        }
        
        
    }catch {
     toast.error("Error while registering");
}

   }
    return (
        <>
           <form  onSubmit={handleSubmit(SubmitForm)} className="ml-120  h-95 w-95 bg-gray-200 text-black  rounded-lg shadow-lg  mt-10  flex flex-col">
                        <h1 className="text-xl font-bold mt-4 ml-10">{heading}</h1>
                         <FormInput type="text" name="name"  handler={control}   placeholder={namePlaceholder} className="border border-gray-900" />
                         <FormInput type="email" name="email"  handler={control}  placeholder ={emailPlaceholder} className="border border-gray-900" />
                         <FormInput type="password" name="password"  handler={control}   placeholder={passwordPlaceholder} className="border border-gray-900"/>
                         <FormSelect 
                                name="role"
                                handler={control}
                                placeholder="Select Your Role"
                                className="border border-gray-900"
                                options={[ 
                                    { value: "parent", label: "parent" },
                                    { value: "teacher", label: "teacher" },
                                    { value: "student", label: "student" },
                                ]}/>
                         
                         <button type='submit' className="h-10 w-80 mt-7 ml-10 bg-gray-800 text-white rounded-lg hover:bg-amber-400 hover:text-black">Submit</button>
                    </form> 
        </>
    )
}