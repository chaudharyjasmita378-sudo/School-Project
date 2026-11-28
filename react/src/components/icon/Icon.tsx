import { Link } from "react-router";

export interface IPrincipalLeftDashboard{
    to: string;
    leftIcon:React.ReactNode;
    label: string;
    rightIcon: React.ReactNode;
    className?: string;
}
export const LeftSide = ({to,leftIcon,label,rightIcon,className}:Readonly<IPrincipalLeftDashboard>) => {
    return (
        <>
         <Link to={to} className={`h-10 w-50 ml-10 mt-4 rounded-md cursor-pointer  flex gap-2  hover:bg-gray-600 transition ${className}`}>
             <div className="ml-2 mt-2">{leftIcon}</div>
             <p className="ml-2 pt-1">{label}</p>
             <div className="mt-2 ml-auto mr-2">{rightIcon}</div> 
        </Link>
        </> 
    )
}


export interface IFooterIcon{ 
    icon: React.ReactNode;
    label: string;
    className?: string;
}

export const FooterIcon = ({icon,label,className}:Readonly<IFooterIcon>) =>{
    return (
        <>
        <div className="flex space-x-2 ">
            <div className={`mt-2 ${className}`}>{icon}</div>
             <p className={`cursor-pointer hover:text-amber-400 ${className}`}>{label}</p>
        </div>
        </>
    )
}