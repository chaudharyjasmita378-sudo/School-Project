import { useState, type BaseSyntheticEvent } from "react";
import { Toolbar } from "../../components/principal/Toolbar";
import { UserList } from "../../components/users(T,S,P)/userList";
import {SingleUser} from "../../components/users(T,S,P)/SingleUser";
import type { IUser } from "../../context/AuthContext";
import { useEffect } from "react";
import type { AppDispatch, RootState } from "../../config/store";
import { getAllUsers } from "../../reducer/user.reducer";
import { useDispatch, useSelector } from "react-redux";

export interface ITeacher {
  name: string;
  email: string;
  department: string;
}
export default function Teachers() {
 

  const [credentials, setCredentials] = useState<ITeacher>({
    name: "",
    email: "",
    department: "",
  });
  console.log(credentials);

  const handleInputChange = (ev: BaseSyntheticEvent) => {
    const name = ev.target.name;
    setCredentials({
      ...credentials, 
      [name]: ev.target.value,
    });
  };

  // const [userList, setUserList] = useState<Array<IUser>|undefined>();
  // const getAllUsers = async() =>{
  //   try{
  //       const response = await axiosInstance.get("/auth/all-users");
  //       setUserList(
  //           response.data.data.filter ((user:IUser) => user.role === 'parent')
  //       )

  //   }catch{
  //       toast.error("Error while fetching users list", {
  //           description:"Try clearing the cache.."
  //       })
  //   }
  // }
  //  useEffect(() =>{
  //       getAllUsers();
  //   },[])

  const dispatch = useDispatch<AppDispatch>();

  const userList = useSelector((state:RootState) => {
     return state?.user?.list?.filter((user: IUser) => user.role === 'parent')
  })

  useEffect(() => {
    dispatch(getAllUsers());
  },[dispatch])

  return (
    <>
      <Toolbar placeholder="Search Teachers..."  />

      <section className="ml-70 bg-gray-200 mt-20">
        <UserList
          List="List of Parents"
          sub1="Total Parents"
          sub4="New Parents"
          n1={2000}
          n2={45}
          n4={30}
        />

        {/* If the condition is true, render the component; otherwise, render nothing. -> then use && operator */}
        {/* If the condition is true, render the first component; otherwise, render the second component ->  Ternary Operator (? :)*/}

           <>
                   <table className="w-full mt-10 border-2">
              <thead className="bg-gray-800 text-white h-15">
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {userList &&
                  userList?.map((user: IUser, index: number) => (
                    <SingleUser key={index} user={user} />
                  ))}
              </tbody>
            </table>
                   </>
        
      </section>
    </>
  );
}
