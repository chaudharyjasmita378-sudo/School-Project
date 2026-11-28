import { Link } from "react-router-dom";


export default function MyCourse() {
  return (
    <>
  
<div className="min-h-screen ml-70 bg-gray-100 p-8 pt-24">

  <div className="mb-8">
    <h1 className="text-3xl font-bold text-gray-800">My Courses</h1>
    <p className="text-gray-500 mt-2">View all your enrolled courses and course details.</p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="h-32 bg-gray-800 flex items-center justify-center">
        <span className="text-5xl">💻</span>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-amber-600">Computer Science</span>
        <h2 className="text-xl font-bold text-gray-800 mt-2">Software Engineering</h2>
        <p className="text-sm text-gray-500 mt-2">Learn software development principles and methodologies.</p>
        <div className="flex justify-between text-sm text-gray-500 mt-5">
          <span>Instructor</span>
          <span className="font-medium text-gray-800">Ram Sharma</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div className="bg-amber-500 h-2 rounded-full w-3/4"></div>
        </div>
        <p className="text-xs text-gray-500 mt-2">75% Completed</p>
        <div className="flex justify-center w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black transition">
             <Link to="/student/ViewCourse" >View Course</Link>   
        </div>
        
      </div>
    </div>

    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="h-32 bg-amber-500 flex items-center justify-center">
        <span className="text-5xl">🛒</span>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-amber-600">Computer Science</span>
        <h2 className="text-xl font-bold text-gray-800 mt-2">E-Commerce</h2>
        <p className="text-sm text-gray-500 mt-2">Understand online business and electronic transactions.</p>
        <div className="flex justify-between text-sm text-gray-500 mt-5">
          <span>Instructor</span>
          <span className="font-medium text-gray-800">Sita Thapa</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div className="bg-amber-500 h-2 rounded-full w-1/2"></div>
        </div>
        <p className="text-xs text-gray-500 mt-2">50% Completed</p>
         <div className="flex justify-center w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black transition">
             <Link to="" >View Course</Link>   
        </div>
      </div>
    </div>

    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="h-32 bg-green-700 flex items-center justify-center">
        <span className="text-5xl">✍️</span>
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold text-amber-600">Computer Science</span>
        <h2 className="text-xl font-bold text-gray-800 mt-2">Technical Writing</h2>
        <p className="text-sm text-gray-500 mt-2">Develop professional and technical writing skills.</p>
        <div className="flex justify-between text-sm text-gray-500 mt-5">
          <span>Instructor</span>
          <span className="font-medium text-gray-800">Hari Karki</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div className="bg-amber-500 h-2 rounded-full w-1/4"></div>
        </div>
        <p className="text-xs text-gray-500 mt-2">25% Completed</p>
        <div className="flex justify-center w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black transition">
             <Link to="/student/ViewCourse" >View Course</Link>   
        </div>
      </div>
    </div>

  </div>
</div>

    </>
  )
}
