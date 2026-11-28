import axios from "axios";
import { AppConfig } from "./appConfig";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: AppConfig.baseUrl,
  timeout: 30000,
  timeoutErrorMessage: "Server Timed Out...",
  headers: {
    "Content-Type": "application/json"
  }
})

// attach interceptors  
axiosInstance.interceptors.request.use((config) => {
  const _at57 = Cookies.get("_at57")
  if(_at57) {
    config.headers.Authorization = "Bearer "+_at57
  }
  return config;
});
// axiosInstance.interceptors.response.use();


export default axiosInstance