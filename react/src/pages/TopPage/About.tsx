import Footer from "../../components/Common/Footer";
import { Heading } from "../../components/Common/Heading";
import image from "../../assets/images/Principal2.png";
import { FaBriefcase, FaHeart, FaLightbulb, FaUserGraduate } from "react-icons/fa";
import { AboutIcon } from "../../components/icon/AboutIcon";
import { LuUsers } from "react-icons/lu";
import { MdMenuBook } from "react-icons/md";
import { GiRibbonMedal } from "react-icons/gi";
import { FaBook, FaBuilding, FaUsers } from "react-icons/fa";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero2 from "../../assets/images/heroSection1.jpg"
import { H1P } from "../../components/icon/h1P";

export default function AboutPage() {
  return (
    <> 
      <Heading />
      <HeroSection image={Hero2} title="About ABC School" description="Learn more about our institution and its commitment to quality education." />
      <section className="flex mt-10 pt-25">
        <div className="h-130 w-130  shadow-2xl ml-20 rounded-full text-center text-gray-600">
          <img
            src={image}
            alt="Principal"
            className="h-full w-full object-c rounded-full"
          />
        </div>
        <div className="h-150 w-200 bg-white shadow-2xl ml-10 mr-20 text-gray-600 p-5 rounded-lg">
          <h1 className="text-3xl font-bold mt-10 text-center">
            Principal's Message
          </h1>
          <p className="mt-5 text-lg font-semibold ml-5 mr-5">
           
            Dear Students, Parents, and Guardians,
          </p>
          <p className="mt-5 text-md font-semibold ml-5 mr-5">
            Thank you for your interest in ABC School. Located in the heart of
            Kathmandu, Nepal, ABC School is committed to providing a quality
            education in a caring, supportive, and inspiring environment. Our
            goal is to help every student discover their abilities, build
            confidence, and achieve their full potential in both academic and
            personal life.
          </p>
          <p className="mt-5 text-md font-semibold ml-5 mr-5">
            Our students and dedicated teachers are the heart of our school. We
            believe that every child has unique talents and the potential to
            achieve great things. With experienced educators, modern learning
            facilities, and a positive school environment, we encourage our
            students to learn, explore, ask questions, and develop the skills
            they need for their future.
          </p>
          <p className="mt-5 text-md font-semibold ml-5 mr-5">
            We look forward to welcoming you to the ABC School family and
            working together to build a bright and successful future for every
            student.
          </p>
          <h2 className="mt-5 text-lg font-semibold ml-5 mr-5 text-gray-800">
            Phalram Chaudhary
          </h2>
          <h2 className=" text-md font-semibold ml-5 mr-5 text-green-600">
            Principal, ABC Academy
          </h2>
        </div>
      </section>

      <div>
        <H1P title="Our Journey" subtitle={<>A legacy of excellence spanning over two decades of educational innovation and <br/> student success</>} />
        <div className="flex justify-evenly mt-10 w-full  ">
          <AboutIcon icon={<FaBriefcase className="size-7 text-white" />} title="2000 Years" description="Years Experience" />
          <AboutIcon icon={<GiRibbonMedal className="size-7 text-white" />} title="2005" description="First Recognition" classname="bg-orange-700"/>
          <AboutIcon icon={<LuUsers className="size-7 text-white" />}  title="3000" description="Alumni"/>
          <AboutIcon icon={<MdMenuBook className="size-7 text-white" />}  title="2023" description="Modern Campus" classname="bg-orange-700"/>
        </div>
      </div>

      <p className="text-md font-semibold text-gray-600 text-center mt-25">
        From our humble beginnings over 25 Years years ago, NEB has grown into
        one of Nepal's most respected educational <br /> institutions. Our journey has
        been marked by continuous innovation, unwavering commitment to quality,
        and the <br />success of 5000 of students who have gone on to achieve
        remarkable things in their chosen fields.
      </p>

      <div>
        <H1P title="Why Choose ABC Academy?" subtitle={<>Discover what makes us the preferred choice for quality education in Nepal</>} />
      </div>
      <div className="flex justify-evenly mt-10 w-full">
        <AboutIcon icon={<FaUserGraduate className="size-7 text-white"/>} title="Experienced Faculty" className="h-55 w-70" classname="hover:bg-orange-700"  description="Highly qualified and experienced teachers dedicated to student success" />
        <AboutIcon icon={<FaBook className="size-7 text-white "/>} title="Comprehensive Curriculum" className="h-55 w-70" classname="hover:bg-orange-700" description="Well-structured programs that prepare students for higher education" />
        <AboutIcon icon={<FaBuilding className="size-7 text-white"/>} title="Proven Results" className="h-55 w-70" classname="hover:bg-orange-700" description="Consistently high board exam results and university admission rates" />
      </div>

      <div className="flex justify-evenly mt-10 w-full">
        <AboutIcon icon={<FaUsers className="size-7 text-white"/>} title="Modern Facilities" className="h-55 w-70" classname="hover:bg-green-600 bg-orange-700"   description="State-of-the-art laboratories, library, and learning resources" />
        <AboutIcon icon={<FaHeart className="size-7 text-white"/>} title="Caring Environment" className="h-55 w-70" classname="hover:bg-green-600 bg-orange-700" description="A supportive and inclusive atmosphere that promotes student well-being" />
        <AboutIcon  icon={<FaLightbulb className="size-7 text-white"/>} title="Innovation Focus" className="h-55 w-70" classname="hover:bg-green-600 bg-orange-700"  description="Emphasis on critical thinking, creativity, and problem-solving skills" />
      </div>

      <Footer />
   </>
  );
}

