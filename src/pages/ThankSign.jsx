import React, { useContext } from "react";
import Layout from "../layout/Layout";
import MyContext from "../context/MyContext";
import { NavLink } from "react-router-dom";

function ThankSign() {
  const context = useContext(MyContext);
  const { signupUserData, institutionList } = context;
  console.log(signupUserData, institutionList);
  const instituteName = institutionList?.filter((value, index, array) => {
    return value?.institution_id == signupUserData?.institution_id;
  });

  console.log(instituteName);

  return (
    <Layout>
      <div className="container mx-auto pt-5 pb-[200px]">
        <div className="flex flex-col items-center justify-center px-4 p-4 ">
          <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl text-center ">
            <h1 className="text-4xl font-bold mb-3 text-blue-600">
              Thank You {signupUserData?.name}
            </h1>
            <p className="capitalize">Dear {signupUserData?.name},</p>
            <p>
              Thank you for reaching out . We have received your inquiry and
              appreciate your interest in our programs.
            </p>
            <div className="text-start pt-3">
              <p>
                <strong>
                  Next Steps for Student Registration After Payment:
                </strong>
              </p>
              <ul className="list-inside list-disc space-y-2 pt-4">
                <li>Verify payment confirmation email or receipt.</li>
                <li>
                  Log in to your student portal and complete the registration
                  form.
                </li>
                <li>
                  Upload required documents (ID proof, academic certificates,
                  etc.).
                </li>
                <li>
                  Choose your course or program and submit the registration.
                </li>
                <li>
                  Please await the confirmation email with further instructions
                  and your student ID. The confirmation will be sent within 24
                  hours.
                </li>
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

            <NavLink
              to="/"
              className="w-full mt-2 rounded-md py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 text-white"
            >
              Back to Home
            </NavLink>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ThankSign;
