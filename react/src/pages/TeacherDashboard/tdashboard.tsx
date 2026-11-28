   
export default function TeacherDashboard() {
  return (
    <>
    <div className="ml-70 pt-24 p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your teaching overview.</p>
        </div>
        <span className="bg-white px-4 py-2 rounded-lg text-sm text-gray-600 shadow-sm">
          Academic Year: 2026
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-blue-500">
          <p className="text-gray-500">My Classes</p>
          <h2 className="text-3xl font-bold mt-2">4</h2>
          <p className="text-sm text-gray-400 mt-2">Assigned classes</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500">Total Students</p>
          <h2 className="text-3xl font-bold mt-2">120</h2>
          <p className="text-sm text-gray-400 mt-2">Across all classes</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-amber-500">
          <p className="text-gray-500">Pending Assignments</p>
          <h2 className="text-3xl font-bold mt-2">8</h2>
          <p className="text-sm text-gray-400 mt-2">Need checking</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-purple-500">
          <p className="text-gray-500">Today's Classes</p>
          <h2 className="text-3xl font-bold mt-2">3</h2>
          <p className="text-sm text-gray-400 mt-2">Scheduled today</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-800">My Classes</h2>
            <a href="/teacher/classes" className="text-amber-600 text-sm font-medium">View All</a>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h3 className="font-semibold text-gray-800">Class 10 - A</h3>
                <p className="text-sm text-gray-500 mt-1">Software Engineering</p>
              </div>
              <span className="text-sm text-gray-600">35 Students</span>
            </div>

            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h3 className="font-semibold text-gray-800">Class 9 - B</h3>
                <p className="text-sm text-gray-500 mt-1">Database Management</p>
              </div>
              <span className="text-sm text-gray-600">30 Students</span>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-gray-800">Class 8 - A</h3>
                <p className="text-sm text-gray-500 mt-1">Computer Networks</p>
              </div>
              <span className="text-sm text-gray-600">28 Students</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-5">Today's Schedule</h2>

          <div className="space-y-5">
            <div className="flex gap-4 items-center">
              <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm">8:00</span>
              <div>
                <h3 className="font-semibold text-gray-800">Software Engineering</h3>
                <p className="text-sm text-gray-500">Class 10 - A</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm">10:00</span>
              <div>
                <h3 className="font-semibold text-gray-800">Database Management</h3>
                <p className="text-sm text-gray-500">Class 9 - B</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <span className="bg-purple-100 text-purple-700 px-3 py-2 rounded-lg text-sm">12:00</span>
              <div>
                <h3 className="font-semibold text-gray-800">Computer Networks</h3>
                <p className="text-sm text-gray-500">Class 8 - A</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold text-gray-800">Recent Assignments</h2>
          <a href="/teacher/assignments" className="text-amber-600 text-sm font-medium">View All</a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-4">Assignment</th>
                <th className="p-4">Class</th>
                <th className="p-4">Submissions</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              <tr>
                <td className="p-4 font-medium">Software Development Models</td>
                <td className="p-4">Class 10</td>
                <td className="p-4">25 / 35</td>
                <td className="p-4">
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full">Pending</span>
                </td>
              </tr>
              <tr>
                <td className="p-4 font-medium">Database Normalization</td>
                <td className="p-4">Class 9</td>
                <td className="p-4">30 / 30</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">Completed</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>


    </>
  )
}
