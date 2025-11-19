import React, { useContext, useEffect, useState } from "react";
import Layout from "../layout/Layout";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { validationActions } from "../store/validationSlice";
import ApplicationLayout from "./ApplicationLayout";
import MyContext from "../context/MyContext";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import toast from "react-hot-toast";

function PaymentPage() {
  const [open, setOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleOpen = () => setOpen(!open);

  const dispatch = useDispatch();
  const location = useLocation();
  const context = useContext(MyContext);

  const { transformedData2, apiFormData } = context;
  console.log(apiFormData);

  useEffect(() => {
    dispatch(validationActions.setCurrent(3));
    dispatch(validationActions.setNext("/#"));
    dispatch(validationActions.setPrev("/review_application"));
  }, [dispatch]);

  // Sample Data (Replace with dynamic data)
  const studentName = "John Doe";
  const instituteName = "XYZ Institute of Technology";
  const courseName = "B.Tech in Computer Science";

  const subjects = [
    "Data Structures",
    "Algorithms",
    "Database Management",
    "Operating Systems",
  ];

  const courseFee = 40000; // Full Course Fee
  const paymentAmount = JSON.parse(sessionStorage.getItem('fee')).fee; // 10% of the total fee

  // Dynamic Verification Status (Replace with actual API data)
  const [is_active, setIsActive] = useState(apiFormData?.is_submit); // Change to 0 to test "not yes" state
  console.log(is_active);

  const handlePayment = async () => {
    if (!paymentAmount) {
      alert("Invalid course fee");
      return;
    }

    const options = {
      key: "rzp_test_iyiX1aDGtp5l3c", // Replace with actual Razorpay key
      amount: paymentAmount * 100, // Amount in paise
      currency: "INR",
      name: instituteName,
      description: "Admission Fee Payment",
      handler: function (response) {
        toast.success(
          "Payment successful! Payment ID: " + response.razorpay_payment_id
        );
        navigate("/student_login");
      },
      prefill: {
        name: studentName,
        email: "student@example.com",
        contact: "9876543210",
      },
      theme: {
        color: "#004aad",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <ApplicationLayout>
      <div className="container mx-auto py-8 px-4">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full  mx-auto text-center">
          {/* Greeting Message */}
          <div className="flex justify-between mb-4">
            {is_active === "yes" ? (
              <h1 className="text-3xl font-bold  text-green-600">
                🎉 Congratulations, {apiFormData?.student_name}!
              </h1>
            ) : (
              <h1 className="text-3xl font-bold  text-yellow-900">
                🎉 Hey, {apiFormData?.student_name}! , Your Application Form is
                Submitted
              </h1>
            )}

            <Button
              size="sm"
              color="blue"
              onClick={handleOpen}
              variant="gradient"
            >
              View Your Application
            </Button>
          </div>

          {/* Conditional Message for Verification */}
          {is_active === "yes" ? (
            <p className="text-gray-700">
              Your application has been{" "}
              <strong className="font-semibold text-[#2f2f2f]">yes</strong>{" "}
              by the college officials, and you are eligible for admission.
            </p>
          ) : (
            <p className="text-red-600 font-semibold">
              ⚠️ Your application is under review. Please wait until
              verification is complete.
            </p>
          )}

          {/* Institute & Course Details */}
          <div className="bg-gray-100 p-4 mt-5 rounded-md text-left">
            <h2 className="text-xl font-semibold text-blue-600">
              {instituteName}
            </h2>
            <p className="text-lg font-medium text-gray-800">{courseName}</p>
            <h3 className="text-md font-semibold text-gray-700 mt-3">
              Subjects:
            </h3>
            <ul className="list-disc list-inside text-gray-600">
              {subjects.map((subject, index) => (
                <li key={index}>{subject}</li>
              ))}
            </ul>
          </div>

          {/* Fee Details */}
          <div className="mt-6 text-left bg-blue-50 p-4 rounded-md">
            <h2 className="text-lg font-semibold text-blue-600">
              💰 Fee Structure
            </h2>
            <p className="text-gray-800">
              <strong className="font-semibold text-[#2f2f2f]">
                Total {JSON.parse(sessionStorage.getItem('fee')).semester} Fee:
              </strong>{" "}
              ₹{JSON.parse(sessionStorage.getItem('fee')).fee}
            </p>
            <p className="text-gray-800">
              <strong className="font-semibold text-[#2f2f2f]">
                Pay Now :
              </strong>{" "}
              ₹{JSON.parse(sessionStorage.getItem('fee')).fee}
            </p>
          </div>

          <div className="flex justify-center mt-6">
            <img
              loading="lazy"
              width="150"
              src="https://www.parvatias.com/logo/Success.gif"
              alt="Success Animation"
            />
          </div>

          {/* Payment Button - Disabled if Verification Pending */}
          <button
            onClick={handlePayment}
            disabled={is_active != "yes"}
            className={`w-full mt-6 py-3 rounded-lg font-semibold text-lg transition-all ${
              is_active != "yes"
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white"
            }`}
          >
            {is_active != "yes"
              ? "Waiting for Verification"
              : `Pay ₹${JSON.parse(sessionStorage.getItem('fee')).fee} Now & Confirm Admission`}
          </button>
        </div>
      </div>
      <Dialog
        size="lg"
        open={open}
        handler={handleOpen}
        animate={{
          mount: { scale: 1, y: 0 },
          unmount: { scale: 0.9, y: -100 },
        }}
      >
        <DialogBody className="h-[42rem] overflow-scroll">
          <div className="container mx-auto ">
            <div className="bg-white shadow-lg rounded-lg p-5 w-full  mx-auto">
              <h1 className="text-2xl font-bold text-center mb-6">
                📄 Review Application
              </h1>

              {/* Student Information */}
              <div className="mb-6 grid grid-cols-2">
                <h2 className="text-xl col-span-2 font-semibold text-blue-600">
                  🧑 Student Details
                </h2>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Name:
                  </strong>{" "}
                  {apiFormData?.student_name}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Father's Name:
                  </strong>{" "}
                  {apiFormData?.father_name}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Mother's Name:
                  </strong>{" "}
                  {apiFormData?.mother_name}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Guardian Name:
                  </strong>{" "}
                  {apiFormData?.guardian_name}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Gender:
                  </strong>{" "}
                  {apiFormData?.gender}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Email:
                  </strong>{" "}
                  {apiFormData?.email}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Mobile:
                  </strong>{" "}
                  {apiFormData?.mobile_num}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    WhatsApp:
                  </strong>{" "}
                  {apiFormData?.what_app_num}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Aadhar Number:
                  </strong>{" "}
                  {apiFormData?.adhar_number}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Caste:
                  </strong>{" "}
                  {apiFormData?.caste}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Religion:
                  </strong>{" "}
                  {apiFormData?.religion}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Nationality:
                  </strong>{" "}
                  {apiFormData?.nationality}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">DOB:</strong>{" "}
                  {apiFormData?.dob}
                </p>
              </div>

              {/* Address Information */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-blue-600">
                  🏠 Address Details
                </h2>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Permanent Address:
                  </strong>{" "}
                  {apiFormData?.address?.permanent_address}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Local Address:
                  </strong>{" "}
                  {apiFormData?.address?.local_address}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    City:
                  </strong>{" "}
                  {apiFormData?.address?.city}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    District:
                  </strong>{" "}
                  {apiFormData?.address?.district}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    State:
                  </strong>{" "}
                  {apiFormData?.address?.state}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Pincode:
                  </strong>{" "}
                  {apiFormData?.address?.pincode}
                </p>
              </div>

              {/* Academic Details */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-blue-600">
                  🎓 Academic Details
                </h2>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Admission No:
                  </strong>{" "}
                  {apiFormData?.academy?.admission_number}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Academic Year:
                  </strong>{" "}
                  {apiFormData?.academy?.academic_year}
                </p>
                <p>
                  <strong className="font-semibold text-[#2f2f2f]">
                    Subjects:
                  </strong>{" "}
                  {apiFormData?.academy?.subjects}
                </p>
              </div>

              {/* Documents Section */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-blue-600">
                  📁 Uploaded Documents
                </h2>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">
                      Profile Image
                    </p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.profile_image}`}
                      alt="Profile"
                    />
                  </div>
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">Signature</p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.signature}`}
                      alt="Signature"
                    />
                  </div>
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">
                      Aadhar Front
                    </p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.academy?.aadhar_front_image}`}
                      alt="Aadhar Front"
                    />
                  </div>
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">Aadhar Back</p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.academy?.aadhar_back_image}`}
                      alt="Aadhar Back"
                    />
                  </div>
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">
                      10th Marksheet
                    </p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.academy?.class_10th_marksheet}`}
                      alt="10th Marksheet"
                    />
                  </div>
                  <div>
                    <p className=" font-semibold text-[#2f2f2f]">
                      12th Marksheet
                    </p>
                    <img
                      className="w-[150px] rounded-md"
                      src={`https://www.admin.babuedu.com/${apiFormData?.academy?.class_12th_marksheet}`}
                      alt="12th Marksheet"
                    />
                  </div>
                </div>
              </div>

              {/* Application Status */}
              <div className="mt-6 text-center">
                {apiFormData?.status != "approve" ? (
                  <p className="text-red-500 text-lg font-semibold">
                    🚨 Your application is not yes yet. Please wait for
                    confirmation.
                  </p>
                ) : (
                  <p className="text-green-600 text-lg font-semibold">
                    ✅ Your application has been yes. You can proceed with
                    the admission process.
                  </p>
                )}
              </div>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>Cancel</span>
          </Button>
          <Button variant="gradient" color="green" onClick={handleOpen}>
            <span>Confirm</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </ApplicationLayout>
  );
}

export default PaymentPage;
