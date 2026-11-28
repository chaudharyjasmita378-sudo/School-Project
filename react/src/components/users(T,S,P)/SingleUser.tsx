import type { BaseSyntheticEvent } from "react";
import type { IUser } from "../../context/AuthContext";
import { ucFirst } from "../../utilities/helpers";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { toast } from "sonner";
import axiostInstance from "../../config/axiosConfig";
import { useAuth } from "../../hooks/useAuth";

export const SingleUser = ({ user }: Readonly<{ user: IUser }>) => {

  const {loggedInUser} = useAuth();

  const onDeleteClick = async (e: BaseSyntheticEvent) => {
    try{
      e.preventDefault();
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      await axiostInstance.delete('/auth/'+user._id)
      toast.success("User deleted successfully")
      window.location.reload(); 
    };
    }catch{
      toast.error("Error while deleting user")
    }
  };
  return (
    <>
      <tr className="border-b-2">
        <td className="text-center py-3">{ucFirst(user.name)}</td>
        <td className="text-center py-3">{user.email}</td>
        <td className="text-center py-3">{ucFirst(user.role)}</td>
        <td className="text-center py-3">Active</td>

        <td className="py-3">
          <div className="flex gap-2 justify-center">
            <Link
              // to={"/principal/" + user._id + "/detail"}
              to= {`/${loggedInUser?.role}/${user._id}/detail`}
              className="h-8 w-15 bg-blue-600 text-white rounded-md cursor-pointer hover:bg-blue-900 text-center"
            >
              View 
            </Link>
   
            <Link
            //  to={'/principal/' + user._id + '/edit'}
             to= {`/${loggedInUser?.role}/${user._id}/edit`}

             className="h-8 w-15 bg-yellow-500 text-white rounded-md cursor-pointer hover:bg-yellow-900 text-center">
              Edit 
            </Link>  

            <button
              onClick={onDeleteClick}
              className="h-8 w-15 bg-red-500 text-white rounded-md cursor-pointer hover:bg-red-900"
            >
              Delete
            </button>
          </div>
        </td>
      </tr>
    </>
  );
};
