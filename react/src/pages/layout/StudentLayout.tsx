import { Outlet} from "react-router";
import { StudentLeftSide } from "../../components/principal/studentLeftSide";
import { UserHeader } from "../../components/users(T,S,P)/UserHeader";
import NoAccessWithoutLogin from "../../components/Common/NoAccess";

export default function StudentLayout(){
    
    return (
        <>
        <NoAccessWithoutLogin/>
        <div className="h-screen w-full bg-white flex">
            <UserHeader DashboardName="Student Dashboard" />
            
            <StudentLeftSide/>
            <main >
                <Outlet/>
            </main>
        </div>
        </>
    )
}