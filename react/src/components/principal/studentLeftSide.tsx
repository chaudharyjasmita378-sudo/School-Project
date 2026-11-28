import { IoMdHome } from "react-icons/io";
import { GoTriangleRight } from "react-icons/go";
import { FaTasks } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa"; 
import { FaUserCircle } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { LeftSide } from "../icon/Icon";
import logo from "../../assets/images/logo2.png"
import LogoutBtn from "../Common/LogoutBtn";

export const StudentLeftSide = () => {
    
    return ( 
        <>
         <div className="h-screen w-70 bg-gray-800 text-white shadow-6xl flex flex-col fixed">
            <div>
            <img src={logo} alt="logo" className="h-20 w-20 mt-3 ml-20 rounded-full" />
            </div>
                <LeftSide to="/student" leftIcon={<IoMdHome/>}  label="Dashboard"  rightIcon={<GoTriangleRight/>} className=" bg-gray-600"/>
                <LeftSide to="/student/MyProfile"  leftIcon={<FaUserCircle/>} label="MyProfile" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/student/MyCourses" leftIcon={<FaBookOpen/>} label="MyCourses" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/student/Assignment" leftIcon={<FaTasks/>} label="Assignment" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/student/Attendance" leftIcon={<FaUserCheck/>} label="Attendance" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/student/Fees" leftIcon={<FaMoneyBillWave/>} label="Fees" rightIcon={<GoTriangleRight/>}/>
                <LogoutBtn/>
            </div>
        </>
    )
}