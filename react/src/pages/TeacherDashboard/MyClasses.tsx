
export default function MyClasses() {
  return (
    <>
    <div className="ml-70 pt-24 p-8 bg-gray-100 min-h-screen">
  <div className="mb-8">
    <h1 className="text-2xl font-bold text-gray-800">My classes </h1>
    <p className="text-gray-500 mt-1">Manage your assigned classes and students.</p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Total classes </p>
      <h2 className="text-3xl font-bold mt-2">4</h2>
    </div>
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Total Students</p>
      <h2 className="text-3xl font-bold text-blue-600 mt-2">120</h2>
    </div>
    <div className="bg-white p-5 rounded-xl shadow-sm">
      <p className="text-gray-500">Subjects</p>
      <h2 className="text-3xl font-bold text-green-600 mt-2">5</h2>
    </div>
  </div>

  <div className="flex justify-between items-center mb-5">
    <h2 className="text-lg font-semibold text-gray-800">Assigned classes </h2>
    <input
      type="text"
      placeholder="Search classes.."
      className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-amber-400"
    />
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center">
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">class 10</span>
        <span className="text-gray-400 text-sm">2026</span>
      </div>
      <h3 className="text-xl font-bold mt-5 text-gray-800">Software Engineering</h3>
      <p className="text-gray-500 text-sm mt-2">Section: A</p>
      <div className="border-t mt-5 pt-4 flex justify-between text-sm">
        <span className="text-gray-500">Total Students</span>
        <span className="font-semibold">35 Students</span>
      </div>
      <button className="w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black">
        View classes 
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center">
        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">classes  9</span>
        <span className="text-gray-400 text-sm">2026</span>
      </div>
      <h3 className="text-xl font-bold mt-5 text-gray-800">Database Management</h3>
      <p className="text-gray-500 text-sm mt-2">Section: B</p>
      <div className="border-t mt-5 pt-4 flex justify-between text-sm">
        <span className="text-gray-500">Total Students</span>
        <span className="font-semibold">30 Students</span>
      </div>
      <button className="w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black">
        View classes 
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex justify-between items-center">
        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">class  8</span>
        <span className="text-gray-400 text-sm">2026</span>
      </div>
      <h3 className="text-xl font-bold mt-5 text-gray-800">Computer Networks</h3>
      <p className="text-gray-500 text-sm mt-2">Section: A</p>
      <div className="border-t mt-5 pt-4 flex justify-between text-sm">
        <span className="text-gray-500">Total Students</span>
        <span className="font-semibold">28 Students</span>
      </div>
      <button className="w-full mt-5 bg-gray-800 text-white py-2 rounded-lg hover:bg-amber-400 hover:text-black">
        View classes 
      </button>
    </div>

  </div>
</div>
    </>
  )
}
 