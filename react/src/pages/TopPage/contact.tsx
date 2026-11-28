import Footer from "../../components/Common/Footer";
import { Heading } from "../../components/Common/Heading";
import { IoIosArrowRoundForward } from "react-icons/io";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { MessageInput } from "../../components/icon/messageInput";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero5 from "../../assets/images/heroSection5.jpg";
import { H1P } from "../../components/icon/h1P";

export interface ICredentials {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string; 
}
const ContactDTO = z.object({
  name: z.string().nonempty("Please enter your Full Name").nonoptional(),
  email: z.email().nonempty("Please enter your email address").nonoptional(),
  phone: z.string().nonempty("Please enter your Phone ").nonoptional(),
  subject: z.string().nonempty("Please enter your Subject ").nonoptional(),
  message: z.string().nonempty("Message is required").nonoptional(),
});

export default function Contact() {
  const {  handleSubmit, control,  formState: { errors } } = useForm<ICredentials>({ 
    defaultValues: {
      name: "", 
      email: "",   
      phone: "",  
      subject: "",  
      message: "",  
    }, 
    resolver: zodResolver(ContactDTO),  
  });

  const handleMessageSubmit = (data: ICredentials) => {
    console.log(data);
  };

  return (
    <section>
      <Heading />
      <HeroSection image={Hero5} title="Contact Us" description="Have questions or feedback? We'd love to hear from you!" />
      <div>
        <p className="font-semibold text-5xl text-center text-gray-500">
          Get in Touch
        </p>
        <IoIosArrowRoundForward className="text-6xl origin-left scale-x-180 ml-130  text-amber-500" />
      </div>


      <H1P title="Contact Us"/>
      <form
        onSubmit={handleSubmit(handleMessageSubmit)}
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >
          <div className="w-100 flex flex-col gap-5 mb-15">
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
              placeholder="Phone"
              handler={control}
              className=""
              errMsg={errors?.phone?.message}
            />

            <MessageInput
              type="text"
              name="subject"
              placeholder="Subject"
              handler={control}
              className=""
              errMsg={errors?.subject?.message}
            />

            <MessageInput
              type="text"
              name="message"
               placeholder="Write your message..."
               handler={control}
               errMsg={errors?.message?.message}
            />

            <button className="h-12 w-full bg-gray-800 text-white font-semibold rounded-lg hover:bg-amber-400 hover:text-black transition">
              Send Message
            </button>
          </div>
       
      </form>

      <Footer />
    </section>
  );
}
