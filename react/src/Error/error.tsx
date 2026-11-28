import { BackToHome } from "../components/Common/BackToHome";

export default function ErrorPage(){ 
  return (<>
    <div className="flex flex-col items-center justify-center h-screen bg-gray-800 text-white">
      <h1 className="text-6xl font-bold text-red-700 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
      <p className="text-white mb-6 text-center max-w-lg">
        Oops! The page you are looking for does not exist, has been moved, or the URL may be incorrect.
      </p>  
      
      <BackToHome to="/" label="Back to Home" className="bg-red-700 mr-65 "/>
    </div>
  </>)
} 