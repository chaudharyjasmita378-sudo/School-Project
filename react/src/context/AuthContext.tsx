import { createContext, type Dispatch, type SetStateAction } from "react"; 
import type { ICredentials } from "../types/authTypes";

export type IUser = {
  _id: string,
  address:string,
  bio:string,
  createdAt:string,
  email:string,
  gender:string,
  name:string,
  phone:string,
  role:string, 
  updatedAt:string, 
  status:string,
  class:string
}; 

export interface IAuthContext {
  login: (data: ICredentials) => Promise<IUser | void>;
  getLoggedInUser: () => Promise<IUser | void>;
  loggedInUser: undefined | IUser,
  setLoggedInUser: Dispatch<SetStateAction<IUser|undefined>>
}
const AuthContext = createContext<IAuthContext>({
  loggedInUser: undefined,
  login: async (): Promise<IUser | void> => {},
  getLoggedInUser:  async (): Promise<IUser | void> => {}, 
  setLoggedInUser: ():void => {}
});
export default AuthContext

