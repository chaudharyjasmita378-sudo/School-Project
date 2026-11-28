export default function ViewCourse() {
    return (
        <>
        
<div className="min-h-screen ml-100 bg-gray-100 p-8 pt-24">

  <div className="bg-gray-800 text-white p-6 rounded-xl mb-6">
    <p className="text-amber-400 text-sm font-semibold">MY COURSES / SOFTWARE ENGINEERING</p>
    <h1 className="text-3xl font-bold mt-3">Software Engineering</h1>
    <p className="text-gray-300 mt-2">Learn software development principles, design, testing and maintenance.</p>
    <p className="text-sm mt-4">Instructor: Ram Sharma | Semester: 6th</p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500 text-sm">Course Progress</p>
      <h2 className="text-2xl font-bold mt-2">75%</h2>
      <div className="bg-gray-200 h-2 rounded-full mt-3">
        <div className="bg-amber-500 h-2 w-3/4 rounded-full"></div>
      </div>
    </div>

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500 text-sm">Total Lessons</p>
      <h2 className="text-2xl font-bold mt-2">20</h2>
    </div>

    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500 text-sm">Assignments</p>
      <h2 className="text-2xl font-bold mt-2">5</h2>
    </div>

  </div>

  <div className="bg-white rounded-xl shadow p-6">
    <h2 className="text-xl font-bold text-gray-800 mb-5">Course Materials</h2>

    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h3 className="font-semibold">Unit 1: Introduction to Software Engineering</h3>
        <p className="text-sm text-gray-500 mt-1">PDF · 12 Pages</p>
      </div>
      <span className="text-green-600 text-sm font-semibold">Completed</span>
    </div>

    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h3 className="font-semibold">Unit 2: Software Development Life Cycle</h3>
        <p className="text-sm text-gray-500 mt-1">PDF · 18 Pages</p>
      </div>
      <span className="text-green-600 text-sm font-semibold">Completed</span>
    </div>

    <div className="flex justify-between items-center border-b py-4">
      <div>
        <h3 className="font-semibold">Unit 3: Software Design</h3>
        <p className="text-sm text-gray-500 mt-1">PDF · 15 Pages</p>
      </div>
      <span className="text-amber-600 text-sm font-semibold">In Progress</span>
    </div>

    <div className="flex justify-between items-center py-4">
      <div>
        <h3 className="font-semibold">Unit 4: Software Testing</h3>
        <p className="text-sm text-gray-500 mt-1">PDF · 20 Pages</p>
      </div>
      <span className="text-gray-400 text-sm font-semibold">Not Started</span>
    </div>
  </div>

</div>

        </>
    )
}