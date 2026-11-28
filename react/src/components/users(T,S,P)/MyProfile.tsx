
// import { useEffect } from "react";
// import  axiosInstance from "../../config/axiosConfig"
import { useAuth } from "../../hooks/useAuth";
import { nameImage } from "../../utilities/helpers";
import { Link } from "react-router-dom";
   
export default function Profile () {

    const {loggedInUser} = useAuth();
    console.log("Logged in user:", loggedInUser);
console.log("User ID:", loggedInUser?._id);
        
    return (
        <>
        <div className="min-h-screen w-full bg-gray-100 ml-70 pt-20 p-20">

  <div className=" bg-white rounded-xl shadow-md overflow-hidden">

   
    <div className="bg-gray-800 text-white p-6">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <p className="text-gray-300 mt-1">
        View your personal account information
      </p>
    </div>

    
    <div className="p-8">

      
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center text-3xl font-bold text-gray-800">
          {loggedInUser?.name ? nameImage(loggedInUser.name) : ""}
          
        </div>
      </div>

     
      <div className="space-y-1">

        <div className="py-4 border-b border-gray-200 flex justify-between">
          <p className="text-gray-500">Full Name</p>
          <p className="font-semibold text-gray-800">{loggedInUser?.name}</p>
        </div>

        <div className="py-4 border-b border-gray-200 flex justify-between">
          <p className="text-gray-500">Email</p>
          <p className="font-semibold text-gray-800">{loggedInUser?.email}</p>
        </div>

        <div className="py-4 border-b border-gray-200 flex justify-between">
          <p className="text-gray-500">Role</p>
          <p className="font-semibold text-gray-800">{loggedInUser?.role}</p>
        </div>

        <div className="py-4 border-b border-gray-200 flex justify-between">
          <p className="text-gray-500">Phone</p>
          <p className="font-semibold text-gray-800">{loggedInUser?.phone}</p>
        </div>

        <div className="py-4 border-b border-gray-200 flex justify-between">
          <p className="text-gray-500">Address</p>
          <p className="font-semibold text-gray-800">{loggedInUser?.address}</p>
        </div>

      </div>

     
      {/* <div className="mt-6 flex justify-end">
        <Link to={'/student/' + loggedInUser?._id + '/edit'} className="px-6 py-2 bg-gray-800 text-white rounded-md font-semibold hover:bg-amber-400 hover:text-black transition">
          Edit Profile
        </Link>
      </div> */}

    </div>
  </div>
</div>
        </>
    )
}