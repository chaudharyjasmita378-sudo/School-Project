import { FaChalkboardTeacher } from "react-icons/fa"; 
import { FaUserCheck } from "react-icons/fa";
import { FaUmbrellaBeach } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";

export interface IUserList {
  List:string;
  sub1:string;
  sub3?:string;
  sub4:string;
  n1:number;
  n2:number;
  n3?:number;
  n4:number;
}
export const  UserList = ({List, sub1,sub3,sub4 ,n1,n2,n3,n4} : Readonly<IUserList>) => {
  return (
    <>
    <section>
      <p className="text-4xl font-bold text-center mt-5">{List}</p> 
      
              <div className=" mt-10 flex place-content-evenly">
                  <div className="w-50 h-25 bg-white shadow-lg rounded-md flex " > 
                      <span className="ml-3">
                       <p className="font-bold text-gray-600 mt-3">{sub1}</p> 
                       <p className="font-bold text-4xl">{n1}</p>
                      </span>
                      <FaChalkboardTeacher className="text-blue-600 text-4xl mt-9 mr-3"/> 
                  </div>
                  <div className="w-50 h-25 bg-white shadow-lg rounded-md flex" > 
                       <span className="ml-3">
                       <p className="font-bold text-gray-600 mt-3">Active</p> 
                       <p className="font-bold text-4xl">{n2}</p> 
                      </span>
                      <FaUserCheck className="text-green-600 text-4xl mt-9 ml-12"/>
                  </div>
                  { sub3 && n3 !== undefined && (
                    <div className="w-50 h-25 bg-white shadow-lg rounded-md flex" >
                       <span className="ml-3">
                       <p className="font-bold text-gray-600 mt-3">{sub3}</p>
                       <p className="font-bold text-4xl">{n3}</p>
                      </span>
                    <FaUmbrellaBeach className="text-yellow-600 text-4xl mt-9 ml-4" />
                  </div>
                  )}
                  <div className="w-50 h-25 bg-white shadow-lg rounded-md flex" >
                       <span className="ml-3">
                       <p className="font-bold text-gray-600 mt-3">{sub4}</p>
                       <p className="font-bold text-4xl">{n4}</p>
                      </span>
                     <FaUserPlus className="text-purple-600 text-4xl mt-9 mr-3" />
                  </div>
              </div>
      
    </section>
    </>
  )
}

