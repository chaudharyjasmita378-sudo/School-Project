import { useEffect } from "react";
import{ SingleUser }from "../../components/users(T,S,P)/SingleUser";
import type{ IUser } from "../../context/AuthContext";
import type { AppDispatch, RootState } from "../../config/store";
import { getAllUsers } from "../../reducer/user.reducer";
import { useDispatch, useSelector } from "react-redux";



export default function TStudents() {
 
   const dispatch = useDispatch<AppDispatch>();

  const userList = useSelector((state:RootState) => {
    return state?.user?.list?.filter ((user:IUser) => user.role === 'student')
  })

  useEffect(() => {
    dispatch(getAllUsers());
  },[dispatch])

  return (
    <>
    
      <section className="ml-90 bg-gray-200 mt-20">
      
      
         <table className="w-full mt-10 ">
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
         
      </section>
   
    </>
  );
}
