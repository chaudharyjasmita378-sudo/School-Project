import { Outlet } from "react-router";
import { PrincipalLeftSide } from "../../components/principal/PrincipalLeftSide";
import { UserHeader } from "../../components/users(T,S,P)/UserHeader";
import NoAccessWithoutLogin from "../../components/Common/NoAccess";



export default function PrincipalLayout (){
    return (
        <>
        <NoAccessWithoutLogin/>
        <div className="h-screen w-full bg-white ">
            <UserHeader DashboardName="Principal Dashboard"/>
            <PrincipalLeftSide/>

            <main className="pt-16">
                 <Outlet/>
            </main>
             
        </div>
        </> 
    )
}




