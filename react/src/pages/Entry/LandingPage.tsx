import { Heading } from "../../components/Common/Heading";
import Footer from "../../components/Common/Footer";
import Hero1 from "../../assets/images/heroSection.jpg";
import { FaGraduationCap } from "react-icons/fa";
import { FaAward } from "react-icons/fa";
import { FaHandsHelping } from "react-icons/fa";
import vision from "../../assets/images/vision.jpg";
import mission from "../../assets/images/mission.jpg";
import coreValues from "../../assets/images/core.jpg";
import { HeroSection } from "../../components/icon/HeroSection";

export default function LandingPage() {
  return (  
    <>
      <Heading /> 
      <HeroSection image={Hero1} title="Welcome to ABC School" description="Quality Education • Bright Future • Empowering Every Student" />
      <div>
        <div className="text-center ml-60 h-100 w-200 bg-white text-gray-600 shadow-2xl">
          <h1 className="text-3xl font-bold mt-10">Introduction</h1>
          <p className="mt-5 text-lg font-semibold ml-5 mr-5">
            ABC School is a renowned educational institution located in the
            heart of Kathmandu, Nepal. We are committed to providing quality
            education in a safe, inclusive, and supportive learning environment.
            Our dedicated teachers focus on academic excellence while
            encouraging creativity, discipline, leadership, and personal growth.
            With modern facilities, innovative teaching methods, and a strong
            partnership between parents and educators, ABC School prepares
            students to become confident, responsible, and successful
            individuals ready to face the challenges of the future.
          </p>
          <p className="font-bold mt-8">
            "Together, we inspire every student to learn, grow, and achieve
            excellence."
          </p>
        </div>
      </div>

      <div className="flex justify-evenly mt-10 w-full  ">
        <div className="h-13 w-60 bg-white shadow-2xl flex  items-center rounded-md gap-3">
          <FaGraduationCap className="ml-3 size-7" />
          <p className="text-2xl font-bold text-gray-600">1,000+</p>
          <p className="text-xl font-semibold text-gray-600">Students</p>
        </div>
        <div className="h-13 w-60 bg-white shadow-2xl flex  items-center rounded-md gap-3">
          <FaAward className="ml-3 size-7" />
          <p className="text-2xl font-bold text-gray-600">100%</p>
          <p className="text-xl font-semibold text-gray-600">Excellence</p>
        </div>
        <div className="h-13 w-60 bg-white shadow-2xl flex  items-center rounded-md gap-3">
          <FaHandsHelping className="ml-3 size-7" />
          <p className="text-2xl font-bold text-gray-600">100%</p>
          <p className="text-xl font-semibold text-gray-600">Service</p>
        </div>
      </div>

      <div className=" flex   mt-10">
        <div className="h-100 w-120 bg-white shadow-2xl ml-20  text-center text-gray-600">
          <h1 className="text-3xl font-bold mt-10"> Our Vision</h1>
          <p className="mt-5 text-lg font-semibold ml-5 mr-5">
            Our Vision At ABC School, we strive to provide quality education
            that inspires students to achieve academic excellence, build strong
            character, and develop lifelong learning skills in a safe and
            supportive environment. <br></br>
            We are committed to nurturing confident, responsible, and
            compassionate individuals who are prepared to face future challenges
            and make meaningful contributions to their communities and society.
          </p> 
        </div> 

        <div className="h-150 w-130 bg-white  ml-20 ">
          <img
            src={vision}
            alt="vision"
            className="h-full w-full object-cover rounded-full"
          />
        </div>
      </div>

      <div className=" flex mt-10">
        <div className="h-150 w-130 bg-white  ml-5 ">
          <img
            src={mission}
            alt="mission"
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        <div className="h-100 w-120 bg-white shadow-2xl ml-20  text-center text-gray-600">
          <h1 className="text-3xl font-bold mt-10"> Our Mission</h1>
          <p className="mt-5 text-lg font-semibold ml-5 mr-5">
            Our Mission At ABC School, we are dedicated to providing a
            high-quality education that fosters academic excellence, personal
            growth, and social responsibility. We aim to create an inclusive
            learning environment where every student can thrive and reach their
            full potential. <br></br>
            We are committed to nurturing confident, responsible, and
            compassionate individuals who are prepared to face future challenges
            and make meaningful contributions to their communities and society.
          </p>
        </div>
      </div>

      <div className=" flex   mt-10">
        <div className="h-100 w-120 bg-white shadow-2xl ml-20  text-center text-gray-600">
          <h1 className="text-3xl font-bold mt-10"> Our Core Values</h1>
          <p className="mt-2 text-lg font-semibold ml-5 mr-5">Building quality lives and strong culture through… </p>
          <div className="flex justify-center mt-2">
            <ol className="list-disc list-outside text-lg font-semibold">
              <li>Compassion</li>
              <li>Integrity</li>
              <li>Excellence</li> 
              <li>Innovation</li>
              <li>Collaboration</li>
              <li>Teamwork</li>
              <li>Respect</li>
              <li>Responsibility</li>
            </ol>
          </div>
        </div>

        <div className="h-150 w-130 bg-white  ml-20 ">
          <img
            src={coreValues}
            alt="coreValues"
            className="h-full w-full object-cover rounded-full"
          />
        </div>
      </div>

      <Footer />
    </>
  );
}
