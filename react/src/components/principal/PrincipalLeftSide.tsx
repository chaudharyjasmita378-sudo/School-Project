import { IoMdHome } from "react-icons/io";
import { GoTriangleRight } from "react-icons/go";
import { FaChalkboardTeacher } from "react-icons/fa";
import { PiStudentFill } from "react-icons/pi";
import { RiParentFill } from "react-icons/ri"; 
import { FaCalendarAlt } from "react-icons/fa";
import { SiGoogleforms } from "react-icons/si";
import { LeftSide } from "../icon/Icon";
import logo from "../../assets/images/logo2.png"
import LogoutBtn from "../Common/LogoutBtn";


export const PrincipalLeftSide = () => {
    return (
        <>
         <div className="h-screen w-70 bg-gray-800 text-white shadow-6xl flex flex-col fixed">
            <div>
            <img src={logo} alt="logo" className="h-20 w-20 mt-3 ml-20 rounded-full" />
            </div>
                <LeftSide to="/principal" leftIcon={<IoMdHome/>}  label="Dashboard"  rightIcon={<GoTriangleRight/>} className=" bg-gray-600"/>
                <LeftSide to="/principal/teachers" leftIcon={<FaChalkboardTeacher/>} label="Teachers" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/principal/students" leftIcon={<PiStudentFill/>} label="Students" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/principal/parents" leftIcon={<RiParentFill/>} label="Parents" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/principal/calendar" leftIcon={<FaCalendarAlt/>} label="Calender" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/principal/forms" leftIcon={<SiGoogleforms/>} label="Forms" rightIcon={<GoTriangleRight/>}/>

                <LogoutBtn/>
            </div>
        </>
    ) 
}