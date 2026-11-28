import { FormInput, FormSelect } from "../Common/formInput";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../config/axiosConfig";
import { toast } from "sonner";
 import { useAuth } from "../../hooks/useAuth";

export interface IUpdateForm {
  name: string;
  address: string;
  phone: string;
  role: string;
}

const UpdateDTO = z.object({
  name: z.string().nonempty("Name is required").nonoptional(),
  address: z.string().nonempty("Address is required").nonoptional(),
  phone: z.string().nonempty("Phone is required").nonoptional(),
  role: z.string().nonempty("Please select your gender").nonoptional(),
});

export default function UserEdit() {
   
 const{ loggedInUser} = useAuth();

  const { handleSubmit, control, setValue } = useForm<IUpdateForm>({
    defaultValues: {
      name: "",
      address: "",
      phone: "",
      role: "",
    },
    resolver: zodResolver(UpdateDTO),
  });

  const params = useParams();
  const navigate = useNavigate();

  const getUserDetail = async () => {
    try {
      const response = await axiosInstance.get(`/auth/${params.id}/detail`);
      setValue("name", response.data.data.name);
      setValue("address", response.data.data.address);
      setValue("phone", response.data.data.phone);
      setValue("role", response.data.data.gender);
    } catch {
      toast.error("Error fetching user details");
      navigate("/principal/all-users");
    }
  };
  useEffect(() => {
    getUserDetail();
  }, []);

  const submitForm = async (data: IUpdateForm) => {
    try {
      await axiosInstance.put(`/auth/${params.id}`, data, {
        headers: { "Content-Type": "application/json" },
      });
      toast.success("User updated successfully");
     navigate(`/principal/${params.id}/detail`);
      
    } catch {
      toast.error("Error updating user");
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(submitForm)}
        className=" h-95 w-95 bg-gray-200 text-black  rounded-lg shadow-lg ml-100 mt-10  flex flex-col"
      > 
        <h1 className="text-xl font-bold mt-4 ml-10">Edit User</h1>
        {
          loggedInUser  && loggedInUser.role === "principal" ? <> 
          <FormInput
          type="text"
          name="name"
          handler={control}
          placeholder="Name"
          className="border border-gray-900"
        />
        <FormSelect
          name="role"
          handler={control}
          placeholder="Select Your role"
          className="border border-gray-900"
          options={[
            { value: "teacher", label: "teacher" },
            { value: "student", label: "student" },
            { value: "parent", label: "parent" },
          ]}
        /> 
          </> : <></> } 
        
        <FormInput
          type="text"
          name="address"
          handler={control}
          placeholder="Address"
          className="border border-gray-900"
        />
        <FormInput
          type="text"
          name="phone"
          handler={control}
          placeholder="Phone"
          className="border border-gray-900"
        />

        <button
          type="submit"
          className="h-10 w-80 mt-7 ml-10 bg-gray-800 text-white rounded-lg hover:bg-amber-400 hover:text-black"
        >
          Submit
        </button>
      </form>
    </>
  );
}
