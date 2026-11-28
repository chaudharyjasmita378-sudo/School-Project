import PrincipalLayout from "../pages/layout/PrincipalLayout";
import Dashboard from "../pages/Principaldashboard/dashboard";
import Students from "../pages/Principaldashboard/Students";
import Teachers from "../pages/Principaldashboard/Teacher";
import Parents from "../pages/Principaldashboard/Parents";
import ErrorPage from "../Error/error";
import CreateUsers from "../components/users(T,S,P)/CreateUsers";
import UserDetail from "../components/users(T,S,P)/userDetail";
import UserEdit from "../components/users(T,S,P)/UserEdit";


export const PrincipalRouter =[
    {path:"/principal", element:<PrincipalLayout/>, children:[
         {index: true, element:<Dashboard/>},
        {path: "teachers", element: <Teachers/>},
        {path: "students", element: <Students/>},
        {path:"parents", element:<Parents/>},
        {path:"CreateUsers" , element:<CreateUsers/>},
        {path:":id/detail",element:<UserDetail/>},
        {path:":id/edit",element:<UserEdit/>},
         {path:"*", element:<ErrorPage/>} 

    ]} 

] 