import {Link} from "react-router"

export interface IBackToHome{
    to: string;
    label: string;
    className?: string;
}
export const BackToHome = ({to, label,className}:Readonly <IBackToHome>) => {
    return (
        <>
        <div>
            <Link 
             to={to}
             className={`px-6 py-2 ml-65 bg-gray-600 text-white font-semibold rounded hover:bg-amber-400 hover:text-black transition ${className}`}>
             {label}
            </Link>
              </div>
        </> 
    )
}