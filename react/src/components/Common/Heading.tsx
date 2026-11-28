import logo from "../../assets/images/logo2.png";
import { FaSignInAlt } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import {ScrollToTop }from "../ScrollToTop/ScrollToTop";

export const Heading = () => {
    const [show,setShow] = useState(false);
        const Show = () => {
            setShow((prev) => !prev); 
        }
    return (
        <>
        <ScrollToTop />
         <header className=" bg-gray-800 text-white h-25 fixed  w-full  z-50 top-0 left-0 ">
                <nav className="">
                    <div className="py-5 flex items-center  ml-15 "> 
                        <div> 
                            <img src={logo} alt="logo" className="w-18 h-18 rounded-full" /> 
                        </div>
                        <Link to="/" className="ml-15"> Home </Link>
                        <Link to="/about" className="ml-15"> About</Link>
                        <Link to="/programs" className="ml-15">Programs  </Link>
                        {/* <Link to="/contact" className="ml-15">Contact</Link> */}
                        <Link to="/admission" className="ml-15">Admission </Link> 
                        <Link to="/events" className="ml-15">Events </Link>
                        <button onClick = {Show} className="ml-15"> ☰</button>
                        <div className="bg-gray-600  cursor-pointer hover:bg-amber-400 hover:text-black ml-85 ">
                            <Link to="/login" className="flex items-center gap-1 py-1 px-3 ">
                                <FaSignInAlt className="mt-1" />
                                <p>Login</p>
                               <FaAngleDown className="mt-1" />
                            </Link>
                        </div>
                    </div>

                </nav>
            </header>

            <main>
                {show&&( 
                 <div className="fixed right-0 top-0 bottom-0 z-50 min-h-screen w-80 bg-amber-400 text-white font-bold text-xl">
                    <div className="ml-5 mt-20 flex flex-col gap-5">
                      <Link to="/contact">Contact Us</Link>
                      <Link to="/payment">Payment</Link>
                    </div> 

                 </div>
                )}
            </main>
        </>
    )
}
 