import { useAuth } from "../../../hooks/useAuth";

export default function StudentDashboard(){

  const {loggedInUser} = useAuth();
    return (
        <>
         
<div className="min-h-screen ml-70 bg-gray-100 p-8 pt-24">

  <div className="mb-7">
    <h1 className="text-3xl font-bold text-gray-800">Welcome, {loggedInUser?.name} 👋</h1>
    <p className="text-gray-500 mt-2">Here's your academic overview.</p>
  </div>

  
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500">My Courses</p>
      <h2 className="text-3xl font-bold mt-2">06</h2>
    </div>

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500">Attendance</p>
      <h2 className="text-3xl font-bold mt-2 text-green-600">92%</h2>
    </div>

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500">Assignments</p>
      <h2 className="text-3xl font-bold mt-2">04</h2>
    </div>

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500">Pending Fees</p>
      <h2 className="text-3xl font-bold mt-2 text-amber-600">Rs. 0</h2>
    </div>

  </div>

 
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-7">

    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Recent Assignments</h2>

      <div className="border-b py-4">
        <h3 className="font-semibold">Software Engineering</h3>
        <p className="text-sm text-gray-500 mt-1">Project Documentation</p>
        <span className="text-amber-600 text-sm">Pending</span>
      </div>

      <div className="border-b py-4">
        <h3 className="font-semibold">E-Commerce</h3>
        <p className="text-sm text-gray-500 mt-1">Shopping Report</p>
        <span className="text-green-600 text-sm">Submitted</span>
      </div>

      <div className="py-4">
        <h3 className="font-semibold">Technical Writing</h3>
        <p className="text-sm text-gray-500 mt-1">Research Proposal</p>
        <span className="text-amber-600 text-sm">Pending</span>
      </div>
    </div>

    
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">School Notices</h2>

      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded mb-4">
        <h3 className="font-semibold">Upcoming Examination</h3>
        <p className="text-sm text-gray-600 mt-1">Check your examination schedule.</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
        <h3 className="font-semibold">Assignment Reminder</h3>
        <p className="text-sm text-gray-600 mt-1">Submit your pending assignments on time.</p>
      </div>
    </div>

  </div>

</div>

        </>
    )
}