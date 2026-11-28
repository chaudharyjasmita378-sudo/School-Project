import Logo from "../../assets/images/logo2.png";
import { FaFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFax } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";
import { FooterIcon } from "../icon/Icon";


export default function Footer() {
    return (
        <>
        <footer className=" bg-gray-800 text-white  h-100" >
            <section className="  w-full flex ">

               <div className="ml-15 ">
                 <div className="w-35 h-35 ">
                    <img src={Logo} alt="logo" />
                 </div>
                 <p className="font-bold text-2xl mt-4">Follow Us On</p>
                 <div className="flex space-x-4 mt-3  ">
                    <FaFacebook className="h-7 w-7 cursor-pointer hover:bg-blue-700 rounded-full" />
                    <FaSquareInstagram className="h-7 w-7 cursor-pointer hover:bg-pink-700 rounded-full" />
                    <IoLogoYoutube className="h-7 w-7 cursor-pointer hover:bg-red-700 rounded-full" />
                    <IoLogoLinkedin className="h-7 w-7 cursor-pointer hover:bg-blue-700 rounded-full" />
                 </div>
               </div>

               <div className="mt-20 whitespace-nowrap ml-70   ">
                 <p className="font-bold text-2xl  ">Useful Links</p>
                 <ul className="list-disc pl-5 space-y-2 mt-4">
                    <li><a href="#" className="cursor-pointer hover:text-amber-400 ">About Us</a></li>
                    <li><a href="#" className="cursor-pointer hover:text-amber-400">Program</a></li>
                    <li><a href="#" className="cursor-pointer hover:text-amber-400">Admissions</a></li>
                    <li><a href="#" className="cursor-pointer hover:text-amber-400">Career</a></li>
                    <li><a href="#" className="cursor-pointer hover:text-amber-400">Events/News</a></li>
                    <li><a href="#" className="cursor-pointer hover:text-amber-400">Online Applications</a></li>
                 </ul>
               </div>

               <div className="px-80 mt-20 space-y-4 ">
                  <FooterIcon icon={<FaPhoneAlt />} label="+97714545954/4545955/4545956" />
                  <FooterIcon icon={<FaFax />} label="Fax: +977 1 4537867" />
                  <FooterIcon icon={<FaLocationDot />} label="+Dillibazar Height, Kathmandu, Nepal," />
                  <FooterIcon icon={<IoMail />} label="info@school.com" />
                </div>

            </section>

             <div >
                <hr className="  my-5"/>
                <p className="ml-15">© Copyright 2026 ABC School All Rights Reserved</p>
             </div>
        </footer>
        </>
    )
}
