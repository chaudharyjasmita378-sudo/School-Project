import { IoMdHome } from "react-icons/io";
import { GoTriangleRight } from "react-icons/go";
import { FaCalendarAlt } from "react-icons/fa";
import { FaUserCheck } from "react-icons/fa"; 
import { FaUserCircle } from "react-icons/fa";
import { FaChild } from "react-icons/fa";
import { FaMoneyBillWave } from "react-icons/fa";
import { LeftSide } from "../icon/Icon";
import logo from "../../assets/images/logo2.png"
import LogoutBtn from "../Common/LogoutBtn";


export const ParentLeftSide = () => {
    return ( 
        <>
         <div className="h-screen w-70 bg-gray-800 text-white shadow-6xl flex flex-col fixed">
            <div>
            <img src={logo} alt="logo" className="h-20 w-20 mt-3 ml-20 rounded-full" />
            </div>
                <LeftSide to="/parent" leftIcon={<IoMdHome/>}  label="Dashboard"  rightIcon={<GoTriangleRight/>} className=" bg-gray-600"/>
                <LeftSide to="/parent/MyProfile"  leftIcon={<FaUserCircle/>} label="MyProfile" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/parent/MyChild" leftIcon={<FaChild/>} label="MyChild" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/parent/Attendance" leftIcon={<FaUserCheck/>} label="Attendance" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/parent/Fees" leftIcon={<FaMoneyBillWave/>} label="Fees" rightIcon={<GoTriangleRight/>}/>
                <LeftSide to="/teacher/Calendar" leftIcon={<FaCalendarAlt/>} label="Calendar" rightIcon={<GoTriangleRight/>}/>
                
                <LogoutBtn/>
            </div>
        </>
    )
}