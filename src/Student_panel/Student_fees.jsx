import React from "react";
import StudentLayout from "../layout/StudentLayout";
import Heading from "./student_component/Heading";
import CheckoutForm from "./student_component/CheckoutForm";

function Student_fees() {
  return (
    <>
      <StudentLayout>
        <div className="container-fluid mb-5">
          <div className="my-4 mx-3">
            <div>
              <Heading title="Academic Fees" />
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-y-[100px]">
              <div className="flex  flex-col md:justify-start items-start gap-[20px] w-full md:w-1/2">
                <div className="flex items-center justify-between bg-gray-200 p-3 rounded w-full ">
                  <h1 className="text-md font-semibold   ">Academic Fees :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
                <div className="flex items-center justify-between bg-gray-200 p-3 rounded w-full ">
                  <h1 className="text-md font-semibold   ">Admission Fees :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
                <div className="flex items-center justify-between bg-gray-200 p-3 rounded w-full ">
                  <h1 className="text-md font-semibold   ">Other Charges :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
                <div className="flex items-center justify-between bg-blue-200 p-3 rounded w-full ">
                  <h1 className="text-md font-semibold   ">Total Amount :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
                <div className="flex items-center justify-between bg-green-200 p-3 rounded w-full">
                  <h1 className="text-md font-semibold   ">Aready Paid Amount :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
                <div className="flex items-center justify-between bg-red-200 p-3 rounded w-full">
                  <h1 className="text-md font-semibold   ">Due Amount :</h1>
                  <h2 className="text-center text-md text-gray-700">₹ 999</h2>
                </div>
              </div>
              <div className="flex justify-center">
                <CheckoutForm/>
              </div>
            </div>
          </div>
        </div>
      </StudentLayout>
    </>
  );
}

export default Student_fees;
