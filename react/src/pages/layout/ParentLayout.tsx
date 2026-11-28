import { ParentLeftSide } from "../../components/principal/parentLeftSide";
import { Outlet } from "react-router";
import { UserHeader } from "../../components/users(T,S,P)/UserHeader";
import NoAccessWithoutLogin from "../../components/Common/NoAccess";

 export default function ParentLayout(){ 
     return ( 
         <> 
         <NoAccessWithoutLogin/>
         <div className="h-screen w-full bg-white flex"> 
            <UserHeader DashboardName="Parent Dashboard"/> 
             <ParentLeftSide/>  
             <main> 
                 <Outlet/> 
             </main> 
         </div> 
         </>
     )
 }