import Footer from "../../components/Common/Footer";
import { Heading } from "../../components/Common/Heading";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero3 from "../../assets/images/heroSection3.jpg";
import { H1P } from "../../components/icon/h1P";
import { MessageInput } from "../../components/icon/messageInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

 
 export interface ICredentials {
   name: string;
   email: string;
   phone: string;
   FatherName: string;
   MotherName: string;
   ParentsMobile: string;
 }
 const ContactDTO = z.object({
   name: z.string().nonempty("Please enter your Full Name").nonoptional(),
   email: z.email().nonempty("Please enter your email address").nonoptional(),
   phone: z.string().nonempty("Please enter your Phone ").nonoptional(),
   FatherName: z.string().nonempty("Please enter your Father's Name").nonoptional(),
   MotherName: z.string().nonempty("Please enter your Mother's Name").nonoptional(),
   ParentsMobile: z.string().nonempty("Please enter your Parents' Mobile Number").nonoptional(),
 });
 
 export default function Admission() {
   const { handleSubmit,control, formState: { errors }} = useForm<ICredentials>({ 
     defaultValues: {
       name: "", 
       email: "",   
       phone: "",  
       FatherName: "",  
       MotherName: "",  
       ParentsMobile: "",  
     }, 
     resolver: zodResolver(ContactDTO),  
   });
 
   const handleMessageSubmit = (data: ICredentials) => {
     console.log(data);
   };
   return (
    <>
        <Heading />

        <HeroSection image={Hero3} title="Admission" description="Join our school community and embark on a journey of academic excellence, personal growth, and lifelong learning." />
        <H1P title="Online Application Form" subtitle={<>Fill out the form below to apply for admission to ABC School</>} />

       

        <form onSubmit={handleSubmit(handleMessageSubmit)} className="min-h-screen flex items-center justify-center ">
          <div className="w-120 flex flex-col gap-5 mt-10 mb-15">
            <MessageInput
              type="text"
              name="name"
              placeholder="Full Name"
              handler={control}
              className=""
              errMsg={errors?.name?.message}
            />

            <MessageInput 
              type="email" 
              name="email"
              placeholder="Email"
              handler={control}
              className=""
              errMsg={errors?.email?.message}
            />

            <MessageInput
              type="tel"
              name="phone"
              placeholder="Personal Mobile Number"
              handler={control}
              className=""
              errMsg={errors?.phone?.message}
            />

             <MessageInput
              type="text"
              name="FatherName"
              placeholder="Father's Name "
              handler={control}
              className=""
              errMsg={errors?.FatherName?.message}
            />

             <MessageInput
              type="text" 
              name="MotherName"
              placeholder="Mother's Name"
              handler={control}
              className=""
              errMsg={errors?.MotherName?.message}
            />

            <MessageInput
              type="tel"
              name="ParentsMobile"
              placeholder="Parents Mobile Number"
              handler={control}
              className=""
              errMsg={errors?.ParentsMobile?.message}
            />
            

            <button className="h-12 w-full bg-gray-800 text-white font-semibold rounded-lg hover:bg-amber-400 hover:text-black transition">
              Send Message
            </button>
          </div>

        </form>
        <Footer/>
    </>
   )
 }
 