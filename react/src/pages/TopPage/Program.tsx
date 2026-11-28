import { Heading } from "../../components//Common/Heading";
import Footer from "../../components/Common/Footer";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero2 from "../../assets/images/heroSection2.jpg";
import { AboutIcon } from "../../components/icon/AboutIcon";
import {  FaGraduationCap, FaLaptop, FaMusic } from "react-icons/fa6";
import { MdMenuBook,MdPalette } from "react-icons/md";
import { IoIosFootball } from "react-icons/io";
import { H1P } from "../../components/icon/h1P";


export default function Programs() {
  return (
    <>
      <Heading />
 
     <HeroSection image={Hero2} title="Our Programs" description="Discover educational programs designed to inspire learning, creativity, personal growth, and a bright future." />

     <section className="bg-gray-200">
    
            <H1P title="Academic Programs" subtitle={<>Detailed overview of our academic programs with comprehensive curriculum <br/> and features</>}/>            
            <div className="flex justify-evenly mt-10 w-full">
                <AboutIcon icon={<MdMenuBook className="text-white size-8 " />} title="Primary Education" description="Foundation for lifelong learning and development."  className="h-56 w-65" classname="bg-orange-700"/>
                <AboutIcon icon={<FaGraduationCap className="text-white size-8" />} title="Secondary Education" description="Comprehensive curriculum for academic excellence." className="h-56 w-65" classname="bg-orange-700"/>
                <AboutIcon  icon={<IoIosFootball className="text-white size-9" />} title="Extracurricular Activities" description="Opportunities for personal growth, creativity, and teamwork." className="h-56 w-65" classname="bg-orange-700"/>
            </div>

             <H1P title="Our Special Programs" />

             <div className="flex justify-evenly mt-10 w-full">
                <AboutIcon icon={<FaLaptop className="text-white size-7" />} title="Computer and Technology" description="Enhancing digital literacy and technological skills." className="h-50 " classname="bg-green-700"/> 
                <AboutIcon icon={<MdPalette className="text-white size-7" />} title="Arts & Creativity" description="Fostering artistic expression and creative thinking." className="h-50 " classname="bg-green-700"/>
                <AboutIcon icon={<FaMusic className="text-white size-7" />} title="Music & Culture " description="Promoting cultural awareness & music" className="h-50 " classname="bg-green-700"/> 
             </div>
        

     </section>

     

      <Footer />
    </>
  );
}