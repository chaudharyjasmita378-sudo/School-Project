import Footer from "../../components/Common/Footer";
import { Heading } from "../../components/Common/Heading";
import { FaGripLines } from "react-icons/fa6";
import { HeroSection } from "../../components/icon/HeroSection";
import Hero6 from "../../assets/images/heroSection6.jpg";

export default function PaymentNotice() {
  return (
    <>
      <Heading /> 
      <HeroSection image={Hero6} title="Payment Notice" description="Stay updated with the latest information about school fee payments." />

      <div>
        <p className="font-semibold text-5xl text-center text-gray-500 mt-5">
          Payment Notice
        </p>
        <FaGripLines className="text-6xl origin-left scale-x-180 ml-140  text-amber-500" />
      </div>

      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="h-160 w-200 bg-white hover:shadow-2xl ">
          <p className="ml-10 mt-15 text-xl font-bold text-gray-500">
            Dear Parents and Students,
          </p>
          <p className="ml-10 mt-5">
            We kindly inform you that school fees can be paid online through the
            school management system.
          </p>
          <p className="ml-10  mt-5">
            If you wish to pay the school fees online, you must first log in to
            your account using the credentials provided by the school
            administration. After logging in, you can access the payment section
            and pay the fees for yourself or your child, depending on your
            account role.
          </p>
          <h2 className="ml-10  mt-5 text-xl font-bold text-amber-500">
            Online Payment Process
          </h2>
          <ol className="list-decimal ml-20  mt-5 text-md font-bold text-gray-700">
            <li>
              Log in to your account using the credentials provided by the
              school administration.
            </li>
            <li> Go to the Payment / Fee section. </li>
            <li> View the pending fee details.</li>
            <li>Select the fee you want to pay. </li>
            <li>Choose the available online paymentmethod.</li>
            <li> Confirm and complete the payment.</li>
          </ol>
          <p className="ml-10  mt-5">
            After successful payment, the payment status will be updated in the
            system.
          </p>
          <p className="ml-10  mt-5">
            Thank you for using our school management system.
          </p>
          <p className="ml-10  mt-5 text-xl font-bold text-gray-500">
            School Administration
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
