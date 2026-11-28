import { useAuth } from "../../hooks/useAuth";

export interface IUserHeader{
    DashboardName:string, 
}

export const UserHeader = ({DashboardName}:Readonly<IUserHeader>) => {
  const { loggedInUser } = useAuth();

  console.log(loggedInUser);  

  return ( 
    <header className="w-full h-16  bg-gray-800 text-white shadow-md flex items-center px-8 justify-between fixed">
      <div className="flex items-center gap-3">
        <span className="text-2xl ml-70 font-bold text-emerald-50">
          {DashboardName} 
        </span>  
      </div>   

      <div className="flex items-center gap-4"> 
        <span className="text-white font-medium">  
          Welcome, {loggedInUser?.name} 
        </span>
      </div>
    </header>
  );
};