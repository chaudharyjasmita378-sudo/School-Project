

export default function Fees() {
  return (
    <>
    
<div className="min-h-screen ml-70 bg-gray-100 p-8 pt-24">

  <div className="mb-7">
    <h1 className="text-3xl font-bold text-gray-800">Fee Payment</h1>
    <p className="text-gray-500 mt-2">View your fee details and pay using the school QR code.</p>
  </div>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

   
    <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Fee Summary</h2>

      <div className="flex justify-between border-b py-4">
        <span className="text-gray-500">Tuition Fee</span>
        <span className="font-semibold">Rs. 25,000</span>
      </div>

      <div className="flex justify-between border-b py-4">
        <span className="text-gray-500">Library Fee</span>
        <span className="font-semibold">Rs. 2,000</span>
      </div>

      <div className="flex justify-between border-b py-4">
        <span className="text-gray-500">Examination Fee</span>
        <span className="font-semibold">Rs. 3,000</span>
      </div>

      <div className="flex justify-between py-5">
        <span className="font-bold text-gray-800">Total Amount</span>
        <span className="text-xl font-bold text-amber-600">Rs. 30,000</span>
      </div>

      <div className="bg-red-50 p-4 rounded-lg flex justify-between">
        <span className="text-red-600 font-medium">Payment Status</span>
        <span className="text-red-600 font-bold">Unpaid</span>
      </div>
    </div>

    
    <div className="bg-white rounded-xl shadow p-6 text-center">
      <h2 className="text-xl font-bold text-gray-800">Scan & Pay</h2>
      <p className="text-sm text-gray-500 mt-2">Scan the school's official QR code.</p>

      <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 mt-5">
        <div className="w-48 h-48 mx-auto bg-gray-100 flex items-center justify-center rounded-lg">
          <p className="text-gray-400 text-sm">School QR Code</p>
        </div>
      </div>

      <p className="font-bold text-gray-800 mt-4">ABC School</p>
      <p className="text-sm text-gray-500">Amount: Rs. 30,000</p>

      <button className="w-full mt-5 bg-gray-800 text-white py-3 rounded-lg font-semibold hover:bg-amber-400 hover:text-black transition">
        I Have Paid
      </button>
    </div>

  </div>

 
  <div className="bg-white rounded-xl shadow p-6 mt-6">
    <h2 className="text-xl font-bold text-gray-800 mb-4">Payment History</h2>

    <div className="flex justify-between items-center border-b py-4">
      <div>
        <p className="font-semibold">Previous Semester Fee</p>
        <p className="text-sm text-gray-500">October 15, 2026</p>
      </div>
      <span className="text-green-600 font-semibold">Paid · Rs. 20,000</span>
    </div>

    <div className="flex justify-between items-center py-4">
      <div>
        <p className="font-semibold">Current Semester Fee</p>
        <p className="text-sm text-gray-500">Due: November 15, 2026</p>
      </div>
      <span className="text-red-600 font-semibold">Unpaid · Rs. 30,000</span>
    </div>
  </div>

</div>

    </>
  )
}
