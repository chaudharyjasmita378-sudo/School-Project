import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import axiosInstance from "../../config/axiosConfig";
import { useEffect ,useState} from "react";
import type{ IUser } from "../../context/AuthContext";
import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth";

export default function UserDetail() {

  const {loggedInUser} = useAuth();

    const [detail,setDetail] = useState<IUser | undefined>() 
    const params = useParams<{id: string}>(); 
    const navigate = useNavigate(); 

    const userDetailFetch = async () => {
        try{
            const response = await axiosInstance.get("/auth/"+params.id+"/detail")
            setDetail(response.data.data)

        }catch {
            toast.error("Error fetching user detail.")
            navigate('/principal')
        }
    }

    useEffect(() =>{ 
        userDetailFetch()
    },[params])

  return (
    <>
    {detail && (
         <div className="ml-70 pt-20 min-h-screen bg-gray-100 p-8">

      <div className="w-150 mx-auto bg-white rounded-lg shadow-md">

        <div className="bg-gray-800 text-white p-6 rounded-t-lg">
          <h1 className="text-2xl font-bold">
           {detail.name  } Detail
          </h1>
          <p className="text-gray-300 mt-1">
            View user's account information
          </p>
        </div>

        <div className="p-8">

          <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500 ">
              Full Name:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
             {detail.name}
            </p>
          </div>

          <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500">
              Email:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
              {detail.email}
            </p>
          </div>

           <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500">
              Role:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
              {detail.role}
            </p>
          </div>

         { detail.role === 'student' &&
          <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500">
              Class:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
             {detail.class}
            </p>
          </div>
          }


          <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500">
              Phone:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
              {detail.phone}
            </p>
          </div>

          <div className="py-4 border-b border-gray-200 flex gap-5">
            <p className="text-md text-gray-500">
              Address:
            </p>
            <p className="text-lg font-semibold text-gray-800 ">
              {detail.address}
            </p>
          </div>

          <div className="py-4 flex gap-5">
            <p className="text-md text-gray-500">
              Status:
            </p>
            <p className="text-lg font-semibold text-green-600 ">
              Active
            </p>
          </div>

          <div className="mt-6">
            <Link to={`/${loggedInUser?.role}/${detail._id}/edit`} className="px-6 py-2 bg-gray-800 text-white rounded-md font-semibold hover:bg-amber-400 hover:text-black transition">
              Edit Profile
            </Link>
          </div>

        </div>
      </div>

    </div>
    )}
    </>
  );
}