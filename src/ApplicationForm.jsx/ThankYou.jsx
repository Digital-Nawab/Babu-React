import React from "react";
import Layout from "../layout/Layout";

function Thankyou() {
  return (
    <Layout>
      <div className="container mx-auto pt-5 pb-[200px]">
        <div className="flex flex-col items-center justify-center px-4 p-4 ">
          <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl text-center ">
            <h1 className="text-4xl font-bold mb-3 text-blue-600">
              Thank You!
            </h1>
            <p>Dear [Student/Applicant Name],</p>
            <p>
              Your application form has been successfully submitted. The next steps are as follows:
            </p>
            <div className="text-start pt-3">
              <p>
                <strong>Next Steps:</strong>
              </p>
              <ul className="list-inside list-disc space-y-2 pt-4">
                <li>Your details will be verified by the college officials.</li>
                <li>Verification process may take up to <strong>72 hours</strong>.</li>
                <li>After verification, you will be redirected for the payment of <strong>10% of your selected course fee</strong>.</li>
                <li>Upon successful payment, you will gain access to the student panel.</li>
                <li>Once access is granted, your admission will be officially confirmed.</li>
              </ul>
            </div>

            <div className="flex justify-center items-center">
              <img
                loading="lazy"
                width="150"
                src="https://www.parvatias.com/logo/Success.gif"
                alt="Success Animation"
              />
            </div>

            <button className="w-full mt-2 rounded-md py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 text-white">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Thankyou;
