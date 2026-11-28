

export default function Assignment() {
  return (
    <>
   <div className="ml-100 pt-24 p-8 bg-gray-100 min-h-screen">
  <div className="flex justify-between items-center mb-6">
    <div>
      <h1 className="text-2xl font-bold text-gray-800">My Assignments</h1>
      <p className="text-gray-500">View and submit your assignments.</p>
    </div>
    <span className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg">
      3 Pending
    </span>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Total Assignments</p>
      <h2 className="text-3xl font-bold mt-2">12</h2>
    </div>
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Submitted</p>
      <h2 className="text-3xl font-bold text-green-600 mt-2">8</h2>
    </div>
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Pending</p>
      <h2 className="text-3xl font-bold text-amber-500 mt-2">3</h2>
    </div>
  </div>

  <div className="bg-white rounded-xl shadow-sm overflow-hidden">
    <div className="p-5 border-b">
      <h2 className="text-lg font-semibold">Assignment List</h2>
    </div>

    <div className="divide-y">
      <div className="p-5 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h3 className="font-semibold text-gray-800">Software Engineering</h3>
          <p className="text-sm text-gray-500 mt-1">Topic: Software Development Models</p>
          <p className="text-sm text-gray-500 mt-1">Due Date: Nov 10, 2026</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">Pending</span>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-amber-500">Submit</button>
        </div>
      </div>

      <div className="p-5 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h3 className="font-semibold text-gray-800">E-Commerce</h3>
          <p className="text-sm text-gray-500 mt-1">Topic: Online Payment Systems</p>
          <p className="text-sm text-gray-500 mt-1">Due Date: Nov 05, 2026</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Submitted</span>
          <button className="border border-gray-300 text-gray-600 px-4 py-2 rounded-lg">View</button>
        </div>
      </div>

      <div className="p-5 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h3 className="font-semibold text-gray-800">Technical Writing</h3>
          <p className="text-sm text-gray-500 mt-1">Topic: Report Writing</p>
          <p className="text-sm text-gray-500 mt-1">Due Date: Nov 15, 2026</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">Pending</span>
          <button className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-amber-500">Submit</button>
        </div>
      </div>
    </div>
  </div>
</div>
    </>
  )
}
