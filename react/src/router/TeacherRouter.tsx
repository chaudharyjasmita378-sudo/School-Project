import TeacherLayout from "../pages/layout/TeacherLayout";
import Tdashboard from "../pages/TeacherDashboard/tdashboard";
import TAttendance from "../pages/TeacherDashboard/tAttendance";
import TMyProfile from "../pages/TeacherDashboard/tMyProfile";
import MyClasses from "../pages/TeacherDashboard/MyClasses";
import ErrorPage from "../Error/error";
import TStudents from "../pages/TeacherDashboard/students";
import UserEdit from "../components/users(T,S,P)/UserEdit";
import UserDetail from "../components/users(T,S,P)/userDetail";



export const TeacherRouter =[
    {path:"/teacher" , element:<TeacherLayout/> , children:[
        {index:true, element:<Tdashboard/>},  
        {path:"Attendance" ,element:<TAttendance/>},
        {path:"MyProfile" ,element:<TMyProfile/>},
        {path:"MyCLasses", element:<MyClasses/>},
        {path:"students" , element:<TStudents/>},
         {path:":id/detail",element:<UserDetail/>},
        {path:":id/edit",element:<UserEdit/>},
         {path:"*", element:<ErrorPage/>}

    ]}
] 