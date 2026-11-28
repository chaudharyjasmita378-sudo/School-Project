

export default function TAttendance() {
  return (
   <>
   
<div className="ml-70 min-h-screen bg-gray-100 p-6 pt-24">
  <div className="mb-6">
    <h1 className="text-2xl font-bold text-gray-800">My Attendance</h1>
    <p className="mt-1 text-sm text-gray-500">
      View your attendance records and monthly salary details.
    </p>
  </div>

  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-sm">
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-600">Select Month</label>
      <input type="month" className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-amber-500" />
    </div>
    <div className="text-sm text-gray-500">
      Attendance Period: <span className="font-semibold text-gray-800">Monthly</span>
    </div>
  </div>

  <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">Total Working Days</p>
      <h2 className="mt-2 text-3xl font-bold text-gray-800">26</h2>
    </div>
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">Present Days</p>
      <h2 className="mt-2 text-3xl font-bold text-green-600">23</h2>
    </div>
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">Absent Days</p>
      <h2 className="mt-2 text-3xl font-bold text-red-500">1</h2>
    </div>
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">Leave Days</p>
      <h2 className="mt-2 text-3xl font-bold text-blue-600">2</h2>
    </div>
  </div>

  <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
    <h2 className="mb-4 text-lg font-semibold text-gray-800">Monthly Attendance Summary</h2>
    <div className="mb-2 flex justify-between text-sm">
      <span className="text-gray-500">Attendance Percentage</span>
      <span className="font-bold text-green-600">88.46%</span>
    </div>
    <div className="h-3 w-full rounded-full bg-gray-200">
      <div className="h-3 rounded-full bg-green-500" style={{width: "88.46%"}}></div>
    </div>
  </div>

  <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
    <h2 className="mb-4 text-lg font-semibold text-gray-800">Salary Information</h2>
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      <div>
        <p className="text-sm text-gray-500">Monthly Basic Salary</p>
        <h3 className="mt-1 text-xl font-bold text-gray-800">Rs. 35,000</h3>
      </div>
      <div>
        <p className="text-sm text-gray-500">Estimated Deduction</p>
        <h3 className="mt-1 text-xl font-bold text-red-500">Rs. 1,346</h3>
      </div>
      <div>
        <p className="text-sm text-gray-500">Estimated Salary</p>
        <h3 className="mt-1 text-xl font-bold text-green-600">Rs. 33,654</h3>
      </div>
    </div>
    <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
      This is an estimated salary calculation. Final salary depends on approved leave and school payroll rules.
    </p>
  </div>

  <div className="overflow-hidden rounded-xl bg-white shadow-sm">
    <div className="border-b p-5">
      <h2 className="text-lg font-semibold text-gray-800">Daily Attendance History</h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="p-4">Date</th>
            <th className="p-4">Check In</th>
            <th className="p-4">Check Out</th>
            <th className="p-4">Working Hours</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-gray-700">
          <tr>
            <td className="p-4">01 Nov 2026</td>
            <td className="p-4">9:00 AM</td>
            <td className="p-4">4:00 PM</td>
            <td className="p-4">7 Hours</td>
            <td className="p-4"><span className="rounded-full bg-green-100 px-3 py-1 text-green-700">Present</span></td>
          </tr>
          <tr>
            <td className="p-4">02 Nov 2026</td>
            <td className="p-4">9:15 AM</td>
            <td className="p-4">4:00 PM</td>
            <td className="p-4">6.75 Hours</td>
            <td className="p-4"><span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-700">Late</span></td>
          </tr>
          <tr>
            <td className="p-4">03 Nov 2026</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4"><span className="rounded-full bg-red-100 px-3 py-1 text-red-700">Absent</span></td>
          </tr>
          <tr>
            <td className="p-4">04 Nov 2026</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4"><span className="rounded-full bg-blue-100 px-3 py-1 text-blue-700">Approved Leave</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

   
   </>
  )
}
