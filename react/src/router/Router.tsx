import {createBrowserRouter,RouterProvider} from "react-router";
import ErrorPage from "../Error/error";
import { UserRouter } from "./userRouter";
import { PrincipalRouter } from "./PrincipalRouter";
import { StudentRouter } from "./studentRouter";
import { TeacherRouter } from "./TeacherRouter";
import { ParentRouter } from "./ParentRouter";



export const router = createBrowserRouter([
    ...UserRouter,
    ...PrincipalRouter,
    ...StudentRouter,
    ...TeacherRouter,
    ...ParentRouter,
     {path:"*", element:<ErrorPage/>}, 
    
])

export default function Routerconfig() {
    return (
        <RouterProvider router={router} />
    )
}