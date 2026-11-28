import { IoMdHome } from "react-icons/io";
import { GoTriangleRight } from "react-icons/go";
import { FaTasks } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa"; 
import { FaUserCircle } from "react-icons/fa";
import { FaChalkboardTeacher } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa"; 
import { FaUsers } from "react-icons/fa"; 
import { LeftSide } from "../icon/Icon";
import logo from "../../assets/images/logo2.png"
import LogoutBtn from "../Common/LogoutBtn";


export const TeacherLeftSide = () => { 
    return ( 
        <>
         <div className="h-screen w-70 bg-gray-800 text-white shadow-6xl flex flex-col fixed">
            <div>
            <img src={logo} alt="logo" className="h-20 w-20 mt-3 ml-20 rounded-full" />
            </div>
                <LeftSide to="/teacher" leftIcon={<IoMdHome/>}  label="Dashboard"  rightIcon={<GoTriangleRight/>} className=" bg-gray-600"/>
                <LeftSide to="/teacher/MyProfile"  leftIcon={<FaUserCircle/>} label="MyProfile" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/teacher/MyClasses" leftIcon={<FaChalkboardTeacher/>} label="MyCLasses" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/teacher/Students" leftIcon={<FaUsers/>} label="Students" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/teacher/Attendance" leftIcon={<FaUserCheck/>} label="Attendance" rightIcon={<GoTriangleRight/>}/>
                <LogoutBtn/>
            </div>
        </>
    )
}