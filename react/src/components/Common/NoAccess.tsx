import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function NoAccessWithoutLogin (){
     const {loggedInUser} = useAuth()
    const navigate = useNavigate();

    useEffect (() =>{
        if(!loggedInUser){
            toast.warning("You need to login to access!!")
            navigate('/')
        }
    })
    return (
        <>
       
        </>
    )

}