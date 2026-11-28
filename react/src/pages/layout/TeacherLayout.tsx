import { TeacherLeftSide } from "../../components/principal/teacherLeftSide"
import { Outlet } from "react-router"
import { UserHeader } from "../../components/users(T,S,P)/UserHeader";
import NoAccessWithoutLogin from "../../components/Common/NoAccess";

export default function TeacherLayout(){ 
    return (
        <>
        <NoAccessWithoutLogin/>
        <div className="h-screen w-full bg-white flex"> 
            <UserHeader DashboardName="Teacher Dashboard"/> 
            <TeacherLeftSide/>
            <main>
                <Outlet/>
            </main>

        </div>
        </>
    )
}