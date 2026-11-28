import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import Cookies from "js-cookie";
import type { BaseSyntheticEvent } from "react";

export default function LogoutBtn() {
    const { loggedInUser, setLoggedInUser } = useAuth(); 
    const navigate = useNavigate(); 
  return (
    <>
     <div className="mt-12  ml-18 items-center justify-center">  
                 <Link onClick={(e:BaseSyntheticEvent)=>{  
                    e.preventDefault()  
                    setLoggedInUser(undefined) 
                    Cookies.remove("_at57") 
                    navigate('/') 
                 }} 
                  to={`/${loggedInUser?.role}/me`}  className="px-6 py-2   bg-gray-600 text-white font-semibold rounded hover:bg-amber-400 hover:text-black transition">
                  Logout
                 </Link>
                </div> 
    </>
  )
}
