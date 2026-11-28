import ParentLayout from "../pages/layout/ParentLayout";
import PAttendance from "../pages/ParentDashboard/pAttendance";
import PDashboard from "../pages/ParentDashboard/pDashboard";
import PFees from "../pages/ParentDashboard/pFees";
import PMyChild from "../pages/ParentDashboard/pMyChild";
import PMyProfile from "../pages/ParentDashboard/pMyProfile";
import ErrorPage from "../Error/error";


export const ParentRouter =[
    {path:"/parent" , element:<ParentLayout/> , children:[
        {index:true, element:<PDashboard/>},  
        {path:"Attendance" ,element:<PAttendance/>},
        {path:"MyProfile" ,element:<PMyProfile/>},
        {path:"MyChild", element:<PMyChild/>},
        {path:"Fees" , element:<PFees/>},
    
         {path:"*", element:<ErrorPage/>}

    ]}
] 