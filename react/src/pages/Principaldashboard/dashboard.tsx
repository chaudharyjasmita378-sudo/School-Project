
export default function Dashboard(){
    return (
        <div className="min-h-screen bg-gray-100 text-gray-800 ">
            <div className="flex">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r  border-gray-200 min-h-screen p-6 hidden md:block">
                   
                   
                </aside>

                <main className="flex-1 p-6">
                   
                    {/* Stats */}
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white p-4 rounded shadow">
                            <div className="text-sm text-gray-500">Total Students</div>
                            <div className="text-2xl font-semibold">1,245</div>
                        </div>
                        <div className="bg-white p-4 rounded shadow">
                            <div className="text-sm text-gray-500">Teachers</div>
                            <div className="text-2xl font-semibold">72</div>
                        </div>
                        <div className="bg-white p-4 rounded shadow">
                            <div className="text-sm text-gray-500">Classes</div>
                            <div className="text-2xl font-semibold">36</div>
                        </div>
                        <div className="bg-white p-4 rounded shadow">
                            <div className="text-sm text-gray-500">Attendance Today</div>
                            <div className="text-2xl font-semibold text-green-600">93%</div>
                        </div>
                    </section>

                    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded shadow overflow-hidden">
                                <div className="p-4 border-b">
                                    <h2 className="text-lg font-medium">Recent Activities</h2>
                                </div>
                                <table className="min-w-full text-left divide-y">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2 text-sm text-gray-500">Time</th>
                                            <th className="px-4 py-2 text-sm text-gray-500">Activity</th>
                                            <th className="px-4 py-2 text-sm text-gray-500">By</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        <tr className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm">09:15 AM</td>
                                            <td className="px-4 py-3 text-sm">Attendance report submitted</td>
                                            <td className="px-4 py-3 text-sm">Ms. Alvarez</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm">08:30 AM</td>
                                            <td className="px-4 py-3 text-sm">New student enrolled</td>
                                            <td className="px-4 py-3 text-sm">Admissions</td>
                                        </tr>
                                        <tr className="hover:bg-gray-50">
                                            <td className="px-4 py-3 text-sm">Yesterday</td>
                                            <td className="px-4 py-3 text-sm">Staff meeting scheduled</td>
                                            <td className="px-4 py-3 text-sm">Principal Office</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <aside className="space-y-4">
                            <div className="bg-white p-4 rounded shadow">
                                <h3 className="font-medium mb-2">Announcements</h3>
                                <ul className="text-sm space-y-2 text-gray-700">
                                    <li>Parent-teacher meeting on Friday.</li>
                                    <li>Sports day next month—volunteers needed.</li>
                                </ul>
                            </div>

                            <div className="bg-white p-4 rounded shadow">
                                <h3 className="font-medium mb-2">Quick Links</h3>
                                <div className="flex flex-col text-sm">
                                    <a className="py-1 text-blue-600" href="#">Report Center</a>
                                    <a className="py-1 text-blue-600" href="#">Messaging</a>
                                    <a className="py-1 text-blue-600" href="#">Calendar</a>
                                </div>
                            </div>
                        </aside>
                    </section>
                </main>
            </div>

            
        </div>








    )
}