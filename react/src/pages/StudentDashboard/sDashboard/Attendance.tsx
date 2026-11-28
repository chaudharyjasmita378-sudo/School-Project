export default function Attendance() {
  return (
    <>
      <div className="ml-70 pt-24 p-8 bg-gray-100 min-h-screen">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Attendance</h1>
          <p className="text-gray-500">
            View your attendance record and monthly summary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Total Classes</p>
            <h2 className="text-3xl font-bold mt-2">120</h2>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Present</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">105</h2>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Absent</p>
            <h2 className="text-3xl font-bold text-red-500 mt-2">10</h2>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500">Attendance Rate</p>
            <h2 className="text-3xl font-bold text-amber-500 mt-2">87.5%</h2>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-semibold text-gray-800">Overall Attendance</h2>
            <span className="text-green-600 font-semibold">87.5%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{ width: '87.5%' }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            Your attendance is above the required 75%.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-5 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Attendance History
            </h2>
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
              <option>November 2026</option>
              <option>October 2026</option>
              <option>September 2026</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Subject</th>
                  <th className="p-4">Teacher</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                <tr>
                  <td className="p-4">Nov 01, 2026</td>
                  <td className="p-4">Software Engineering</td>
                  <td className="p-4">Mr. Sharma</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                      Present
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4">Nov 02, 2026</td>
                  <td className="p-4">E-Commerce</td>
                  <td className="p-4">Mrs. Thapa</td>
                  <td className="p-4">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">
                      Absent
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4">Nov 03, 2026</td>
                  <td className="p-4">Technical Writing</td>
                  <td className="p-4">Mr. Karki</td>
                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                      Present
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="p-4">Nov 04, 2026</td>
                  <td className="p-4">E-Governance</td>
                  <td className="p-4">Mrs. Rai</td>
                  <td className="p-4">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                      Late
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
