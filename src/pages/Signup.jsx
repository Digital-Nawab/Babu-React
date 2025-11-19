import React, { useContext, useEffect, useState } from "react";
import { Wizard, useWizard } from "react-use-wizard";
import Layout from "../layout/Layout";
import "../App.css";
import axios from "axios";
import BASSURL from "../URL/BASSURL";
import toast from "react-hot-toast";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  FaFileAlt,
  FaUpload,
  FaRegCheckCircle,
  FaIdCard,
} from "react-icons/fa";
import { FaHandPointRight } from "react-icons/fa";
import MyContext from "../context/MyContext";

function Signup() {
  const navigate = useNavigate();

  const [basicData, setBasicData] = useState({
    college_id: "",
    course_id: "",
    semester_id: "",
    student_name: "",
    gender: "",
    email: "",
    mobile_num: "",
    dob: "",
    father_name: "",
    mother_name: "",
    amount: "100",
    payment_mode: "gateway",
    payment_id: null,
    payment_status: null,
    academic_year: 2,
    status: "pending",
  });

  const [instituteData, setInstituteData] = useState([]);

  useEffect(() => {
    axios
      .get("https://admin.babuedu.com/api/tool/colleges")
      .then((response) => {
        console.log(response.data);
        setInstituteData(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // const [academicYear, setAcademicYear] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get("https://babugroup.digitalnawab.com/api/tool/academic-year")
  //     .then((response) => {
  //       setAcademicYear(response.data?.academic_year);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, []);

  const [academicCources, setAcademicCources] = useState([]);

  useEffect(() => {
    axios
      .get(
        `https://admin.babuedu.com/api/tool/academic-course/${basicData?.college_id}`
      )
      .then((response) => {
        console.log("courses", response.data);
        setAcademicCources(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [basicData?.college_id]);

  const [academicSemester, setAcademicSemester] = useState([]);

  useEffect(() => {
    axios
      .get(
        `https://admin.babuedu.com/api/tool/academic-semester/${basicData?.course_id}`
      )
      .then((response) => {
        console.log("semester", response.data);
        setAcademicSemester(response.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [basicData?.course_id]);

  const [academicYear, setAcademicYear] = useState([]);

  useEffect(() => {
    axios
      .get(`https://admin.babuedu.com/api/tool/academic-year`)
      .then((response) => {
        console.log("year", response.data);
        setAcademicYear(response?.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // const [academicCourceType, setAcademicCourceType] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get(
  //       `https://babugroup.digitalnawab.com/api/tool/academic-course-type?academic_year=${basicData?.academic_year}&academic_course=${basicData?.course}`
  //     )
  //     .then((response) => {
  //       console.log("courseType", response.data.academic_course);
  //       setAcademicCourceType(response?.data?.academic_course);
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [basicData?.academic_year, basicData?.course]);

  // const [academicSubject, setAcademicSubject] = useState([]);

  // useEffect(() => {
  //   axios
  //     .get(
  //       `https://babugroup.digitalnawab.com/api/tool/academic-subject?academic_course=${basicData?.course}`
  //     )
  //     .then((response) => {
  //       console.log("courseSubject", response.data.academic_subject);
  //       setAcademicSubject(response?.data?.academic_subject);
  //     })
  //     .catch((error) => {
  //       console.log("SubjectError", error);
  //     });
  // }, [basicData?.course]);

  // const [academicFee, setAcademicFee] = useState([]);

  // useEffect(() => {
  //   axios
  //     .post(
  //       "https://babugroup.digitalnawab.com/api/tool/academic-fee",
  //       {
  //         academic_year: basicData?.academic_year,
  //         course: basicData?.course,
  //       },
  //       {
  //         auth: {
  //           username: "web-babugroup",
  //           password: "YmFidWdyb3VwQDIwMjQ=",
  //         },
  //       }
  //     )
  //     .then((response) => {
  //       console.log(response, "academic fees");

  //       const check = response?.data?.academic_fee;

  //       check?.map((item) => {
  //         if (item?.id == basicData?.course_type) {
  //           setAcademicFee(item?.academic_fee);
  //           setBasicData({
  //             ...basicData,
  //             academic_fee: item?.academic_fee,
  //           });
  //           console.log(item);
  //           // console.log()
  //         }
  //       });

  //       //  console.log(check)
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // }, [basicData?.academic_year, basicData?.course, basicData?.course_type]);

  // useEffect(() => {
  //   const total =
  //     parseInt(basicData?.academic_fee) + parseInt(basicData?.other_charges);
  //   console.log(total);
  //   setBasicData({
  //     ...basicData,
  //     total_fee: total,
  //     final_fee: total,
  //   });
  // }, [basicData?.academic_fee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBasicData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const context = useContext(MyContext);
  const { setSignupUserData } = context;

  async function handelSubmit(e) {
    e.preventDefault();
    console.log(basicData);

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `https://admin.babuedu.com/api/auth/registration`,
      headers: {
        "Content-Type": "application/json",
      },
      data: basicData,
      auth: {
        username: "web-babugroup",
        password: "YmFidWdyb3VwQDIwMjQ=",
      },
    };
    await axios
      .request(config)
      .then((response) => {
        console.log("signup", response);
        if (response?.data?.code == 319) {
          toast.error(response?.data?.message);
        }

        if (response?.status == 200 || response?.data?.registration_id) {
          const options = {
            key: "rzp_test_iyiX1aDGtp5l3c", // Replace with your Razorpay key
            amount: 100 * 100, // Amount in paise (100 INR)
            currency: "INR",
            name: "Student Registration",
            description: "Registration Fee",
            handler: function (res) {
              console.log(
                `Payment successful! Payment ID: ${res.razorpay_payment_id}`
              );
              console.log(response?.data);
              if (res.razorpay_payment_id) {
                handlePayment({
                  pay_id: res.razorpay_payment_id,
                  id: response?.data?.data?.id,
                });
              }
            },
            prefill: {
              name: "",
              email: "",
              contact: "",
            },
            theme: {
              color: "#007bff",
            },
          };

          const rzp = new window.Razorpay(options);
          rzp.open();
        }
      })
      .catch((error) => {
        console.log(error);
        error.response.data.errors.forEach((value, index, array) => {
          toast.error(value);
        });
      });
  }

  const handlePayment = ({ pay_id, id }) => {
    console.log(pay_id, id);
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/auth/payment-response",
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        amount: 100,
        payment_id: pay_id,
        registration_id: id,
      },
      auth: {
        username: "web-babugroup",
        password: "YmFidWdyb3VwQDIwMjQ=",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
        setSignupUserData(response.data.data);
        sessionStorage.setItem("signUpUser", response?.data?.data);
        setTimeout(() => {
          navigate("/registration/thankyou");
        }, 1000);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const location = useLocation();

  useEffect(() => {
    // Check if the hash exists in the URL
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <Layout>
      <section className="mb-[200px] container mx-auto">
        <div className="relative">
          <div className="row">
            <div className="col-md-12 col-12">
              <div className="card w-100">
                <div className="card-body">
                  <div className="row">
                    <div className="flex flex-col w-full items-start gap-2">
                      <h1 className="text-xl font-semibold">
                        How to get admission?
                      </h1>
                      <p className="text-md text-gray-900">
                        The process to get admission in our University online
                        programmes is not full of many steps but rather a very
                        simple process. You just need to click on REGISTER and
                        fill in the required details. Once you are done filling
                        all the columns, you can go through with the further
                        details and the in depth process of admission will
                        appear on your screen. You can easily apply for the
                        courses you are interested in by following all the
                        instructions given below:
                      </p>
                    </div>
                    <div className="bg-white col-md-6 py-10 px-5 md:px-20">
                      {/* {steps.map((step, index) => (
                        <div
                          key={index}
                          className="flex flex-col items-center text-center bg-white shadow-md p-3 rounded-lg"
                        >
                          <div className="mb-4">{step.icon}</div>
                          <h3 className="text-md font-semibold text-gray-800">
                            {step.title}
                          </h3>
                          {step.description && (
                            <p className="text-gray-600 mt-2">
                              {step.description}
                            </p>
                          )}
                        </div>
                      ))} */}
                      <img src="/assets/img/admission.jpg" alt="" />
                    </div>
                    <div className="col-md-6 py-10 px-5">
                      <div className="flex flex-col items-start gap-5 w-full">
                        <h2 className="text-3xl font-semibold ">
                          Steps by step description to get admission
                        </h2>
                        <div className="flex flex-col gap-4">
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              By clicking on the register button, register with
                              our Mangalayatan Online Programmes of your choice.
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              Fill in all the required information
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              Make the payment
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              Once the payment has been done, you will get a
                              confirmation email and call from our University.
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              You will recieve your userId and password by mail
                              , after Payment verification.
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              Upload all the relevant documents and mark sheets
                              asked for the registration.
                            </h2>
                          </div>
                          <div className="flex items-start gap-4 border-b">
                            <div className="text-blue-900 text-3xl">
                              <FaHandPointRight />
                            </div>
                            <h2 className="text-md text-gray-900">
                              You will be allocated with your roll number and
                              provided access to LMS for all the further
                              processes. Make sure to save it.
                            </h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-24 z-10 left-0 right-0">
            <NavLink to="#form" className="flex justify-center">
              <video src="/assets/img/arrow.webm" loop muted autoPlay></video>
            </NavLink>
          </div>
        </div>

        <form id="form">
          <div className="row mt-[40px]">
            <div className="col-md-12 col-12">
              <div className="card w-100">
                <div className="card-body p-4">
                  <div className="row">
                    <div className="col-md-12 mt-4">
                      <h5 className="form-title text-primary">
                        <span>Basic Information (मूल जानकारी)</span>
                      </h5>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Institute (संस्था)
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <select
                          value={basicData.college_id}
                          onChange={(e) => handleChange(e)}
                          className="form-control select2"
                          name="college_id"
                          required
                        >
                          <option value>
                            Select Institute (संस्थान का चयन करें)
                          </option>
                          {instituteData?.map((data) => (
                            <option key={data.id} value={data?.id}>
                              {data?.college_name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Academic Year <span style={{ color: "red" }}>*</span>
                        </label>
                        <select
                          value={basicData.academic_year}
                          onChange={(e) => handleChange(e)}
                          className="form-control select2"
                          name="academic_year"
                          id="academic_year"
                          style={{ width: "100%", height: 40 }}
                          required
                        >
                          <option value>Select</option>
                          {academicYear && (
                            <option
                              key={academicYear.name}
                              value={academicYear?.id}
                            >
                              {academicYear?.name}
                            </option>
                          )}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Academic Course (शैक्षणिक पाठ्यक्रम){" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <select
                          value={basicData.course_id}
                          onChange={(e) => handleChange(e)}
                          className="form-control select2"
                          name="course_id"
                          id="academic_course"
                          style={{ width: "100%", height: 40 }}
                          required
                        >
                          <option value>Select</option>
                          {academicCources?.map((course) => (
                            <option key={course.id} value={course?.id}>
                              {course?.course_name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Academic Semester{" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <select
                          value={basicData.semester_id}
                          onChange={(e) => handleChange(e)}
                          className="form-control select2"
                          name="semester_id"
                          id="academic_semester"
                          style={{ width: "100%", height: 40 }}
                          required
                        >
                          <option value>Select</option>
                          {academicSemester?.map((course) => (
                            <option key={course.id} value={course?.id}>
                              {course?.semester}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Student Name (छात्र का नाम){" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.student_name}
                          onChange={(e) => handleChange(e)}
                          type="text"
                          className="form-control"
                          name="student_name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Gender (लिंग)<span style={{ color: "red" }}>*</span>
                        </label>
                        <select
                          value={basicData.gender}
                          onChange={(e) => handleChange(e)}
                          className="form-control select2"
                          name="gender"
                          required
                        >
                          <option value>Select Gender</option>
                          <option value="female">Female</option>
                          <option value="male">Male</option>
                          <option value="Others">Others</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Student Email (छात्र ईमेल){" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.email}
                          onChange={(e) => handleChange(e)}
                          type="email"
                          className="form-control"
                          name="email"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Student Contact Number (छात्र संपर्क नंबर)
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.mobile_num}
                          onChange={(e) => handleChange(e)}
                          type="text"
                          className="form-control"
                          onKeyPress="return onlyNumberKey(event)"
                          maxLength={10}
                          minLength={10}
                          name="mobile_num"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          DOB (जन्म तिथि){" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.dob}
                          onChange={(e) => handleChange(e)}
                          type="date"
                          className="form-control"
                          name="dob"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Father Name (पिता का नाम)
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.father_name}
                          onChange={(e) => handleChange(e)}
                          type="text"
                          className="form-control"
                          name="father_name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Mother Name (माँ का नाम){" "}
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={basicData.mother_name}
                          onChange={(e) => handleChange(e)}
                          type="st_email"
                          className="form-control"
                          name="mother_name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="form-group">
                        <label>
                          Enquiry Amount (पूछताछ राशि)
                          <span style={{ color: "red" }}>*</span>
                        </label>
                        <input
                          value={100}
                          onChange={(e) => handleChange(e)}
                          type="text"
                          name="amount"
                          className="form-control"
                          defaultValue={100}
                          disabled
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="form-group flex items-center justify-center gap-2">
                        <input
                          type="checkbox"
                          className=""
                          maxLength={10}
                          minLength={10}
                          required
                        />
                        <label>
                          Please pay a nominal registration fee of ₹100 to
                          complete your registration. (कृपया ₹100 का मामूली
                          पंजीकरण शुल्क अदा करें अपना पंजीकरण पूरा करें।)
                          <span style={{ color: "red" }}>*</span>
                        </label>
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="form-group flex items-center justify-center gap-2">
                        <button
                          type="submit"
                          onClick={handelSubmit}
                          className="btn btn-primary"
                        >
                          Pay Registration Fee (पंजीकरण शुल्क का भुगतान करें)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="col-md-12 text-center mt-4">
            {!isFirstStep && (
              <button
                onClick={() => previousStep()}
                type="reset"
                className="btn btn-danger ms-2"
              >
                Back
              </button>
            )}
            <button type="reset" className="btn btn-warning ms-2">
              Reset
            </button>
            <button
              onClick={() => nextStep()}
              type="submit"
              className="btn btn-success ms-2"
            >
              {!isLastStep ? "Next" : "Submit"}
            </button>
          </div> */}
          </div>
        </form>

        {/* <div>
          <form>
            <div className="row">
              <div className="container mt-5">
                <div className="row justify-content-center">
                  <div className="col-md-6">
                    <div className="card shadow-lg">
                      <div className="card-body text-center">
                        <h3 className="card-title mb-4">
                          Pay Registration Fee
                        </h3>
                        <p className="card-text mb-4">
                          Please pay a nominal registration fee of{" "}
                          <strong>₹100</strong> to complete your registration.
                        </p>
                        <button
                          className="btn btn-primary btn-lg w-100"
                          onClick={handlePayment}
                        >
                          Pay ₹100 Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div> */}
      </section>
    </Layout>
  );
}

export default Signup;
