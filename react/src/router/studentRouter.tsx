
import StudentLayout from "../pages/layout/StudentLayout";
import Assignment from "../pages/StudentDashboard/sDashboard/Assignment";
import Attendance from "../pages/StudentDashboard/sDashboard/Attendance";
import Fees from "../pages/StudentDashboard/sDashboard/Fees";
import MyCourse from "../pages/StudentDashboard/sDashboard/MyCourse";
import MyProfile from "../pages/StudentDashboard/sDashboard/MyProfile";
import StudentDashboard from "../pages/StudentDashboard/sDashboard/sDashboard";
import ErrorPage from "../Error/error";
import ViewCourse from "../components/users(T,S,P)/viewCourse";


export const StudentRouter =[
    {path:"/student" , element:<StudentLayout/> , children:[ 
        {index:true, element:<StudentDashboard/>}, 
        {path:"Assignment" ,element:<Assignment/>}, 
        {path:"Attendance" ,element:<Attendance/>},
        {path:"MyProfile" ,element:<MyProfile/>},
        {path:"MyCourses", element:<MyCourse/>},
        {path:"Fees" ,element:<Fees/>},
        {path:"ViewCourse" ,element:<ViewCourse/>},
        {path:"*", element:<ErrorPage/>}

    ]} 
]