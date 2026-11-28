import { FaPlus } from "react-icons/fa6";
import { Link } from "react-router";

export interface IToolbar {
    placeholder :string;
   
}

export const Toolbar = ({placeholder} : Readonly<IToolbar>) => {
    return (
        <> 
        <div className="ml-70 fixed ">
            <div className="bg-gray-800 text-white h-20 w-250 flex  ">
            
              <div className="flex items-center gap-4 ml-10 mt-5"> 
                  <input type="text" className="h-10 w-150 ml-10 bg-white text-black border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={placeholder} />
                  <div className="h-10 w-30 rounded-md bg-gray-200 text-black flex items-center  gap-2 cursor-pointer hover:bg-gray-300 transition">
                   <Link to="/principal/CreateUsers" className="font-semibold rounded ml-2">  Add </Link>
                   <FaPlus className=" ml-2" />
                  </div>
              </div>
            </div> 
        </div>       
        </>
    ) 
} 