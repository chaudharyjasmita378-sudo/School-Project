
import LandingPage from "../pages/Entry/LandingPage";
import LoginForm from "../pages/Entry/LoginForm";
import Contact from "../pages/TopPage/contact";
import PaymentNotice from "../pages/TopPage/payment";
import AboutPage from "../pages/TopPage/About";
import Programs from "../pages/TopPage/Program";
import Admission from "../pages/TopPage/Admission";
import Event from "../pages/TopPage/Event";



export const UserRouter = [
    {path:"/", element:<LandingPage />}, 
    {path:"/login", element:<LoginForm />},
    {path:"/contact",element:<Contact/>},
    {path:"/payment",element:<PaymentNotice/>},
    {path:"/about",element:<AboutPage/>},
    {path:"/programs",element:<Programs/>},
    {path:"/admission",element:<Admission/>},
    {path:"/events",element:<Event/>}
     
]