import Footer from "../../components/Common/Footer";
import {Heading} from "../../components/Common/Heading";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero3 from "../../assets/images/heroSection4.jpg";
import { H1P } from "../../components/icon/h1P";
import { FaCalendarAlt } from "react-icons/fa";
import image1 from "../../assets/images/1.jpg";
import image2 from "../../assets/images/2.jpg";
import image3 from "../../assets/images/3.jpg";
import image4 from "../../assets/images/4.jpg";
import image5 from "../../assets/images/5.jpg";
import image6 from "../../assets/images/6.jpg";


export default function Event() {
  const events =[
    {date:"AUG 20, 2026",title:"Annual Sports Meet",description:"A day full of sports, teamwork, competition, and exciting activities for our students.", image:image1},
    {date:"SEP 05, 2026",title:"Parents Day",description:"An opportunity for parents and teachers to come together and celebrate student progress.", image:image2},
    {date:"SEP 18, 2026",title:"Science Fair",description:"Students showcase their creativity, experiments, and innovative ideas through science projects." , image:image3},
    {date:"OCT 10, 2026",title:"Cultural Program",description:"A celebration of Nepalese culture, traditions, music, dance, and student talent.", image:image4},
    {date:"NOV 15, 2026",title:"Educational Tour",description:"An educational trip designed to provide students with practical learning experiences.", image:image5},
    {date:"DEC 20, 2026",title:"Annual Function",description:"A special school event celebrating achievements, performances, and memorable moments.", image:image6},
  ];

  return (
    <>
        <Heading />
        <HeroSection image={Hero3} title="Events" description="Discover the exciting events and memorable moments at ABC School." />
        <section className="bg-gray-100 px-20 py-16"> 
          <H1P title="Upcoming Events" subtitle="Explore our upcoming activities, celebrations, and educational events throughout the year." />
          <div className="grid grid-cols-3 gap-8 mt-12">
            {events.map((event,index) =>(
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:-translate-y-2 transition">
                 <div className="h-48 bg-gray-300 flex items-center justify-center">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
               </div>

               <div className="p-6 ">
                <div className="flex items-center gap-2 text-amber-600 font-semibold">
                  <FaCalendarAlt className="text-amber-600" />
                  <span className="text-amber-600 font-semibold">{event.date}</span>
                </div>
                  
                <h2 className="text-xl font-bold mt-4">{event.title}</h2>

                <p className="text-gray-600 mt-2">{event.description}</p>
               </div>
 
              </div>
            ))}

          </div>

        </section>
       
        <Footer/>

      
    </>
  )
}


