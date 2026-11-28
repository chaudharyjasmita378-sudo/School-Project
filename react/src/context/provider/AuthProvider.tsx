import { useEffect, useState, type ReactNode } from "react";
import Cookies from "js-cookie";
import axiosInstance from "../../config/axiosConfig";
import AuthContext, { type IUser } from "../AuthContext";
import type { ICredentials } from "../../types/authTypes";

const AuthProvider = ({ children }: Readonly<{ children: ReactNode }>) => {
  const [loggedInUser, setLoggedInUser] = useState<IUser>();
  const [loading, setLoading] = useState(true);

  const loginUser = async (data: ICredentials) => {
    const response = await axiosInstance.post("/auth/login", data);
    Cookies.set("_at57", response.data.data, {
      expires: 3 / 24,
    });
    return await getLoggedInUser();
  };

  const getLoggedInUser = async (): Promise<IUser> => {
    try {
      const userDetail = await axiosInstance.get("/auth/me", {
        headers: {
          Authorization: "Bearer " + Cookies.get("_at57"),
        },
      });
      setLoggedInUser(userDetail.data.data);
      return userDetail.data.data as IUser;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = Cookies.get("_at57");

    if (token) {
      getLoggedInUser();
    } else {
      setLoading(false);
    }
  }, []);

  return loading ? (
    <div className="flex h-screen w-full items-center justify-center">
      Loading...
    </div>
  ) : (
    <AuthContext.Provider
      value={{ 
        login: loginUser,
        getLoggedInUser:getLoggedInUser,
        loggedInUser:loggedInUser,
        setLoggedInUser:setLoggedInUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
