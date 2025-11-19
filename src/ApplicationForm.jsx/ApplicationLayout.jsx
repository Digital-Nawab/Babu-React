import React, { useContext, useEffect } from "react";
import Navbar from "../layout/Navbar";
import ApplicationNavbar from "./ApplicationNavbar";
import { Checkbox } from "@material-tailwind/react";
import { useState } from "react";
import {
  List,
  ListItem,
  ListItemPrefix,
  ListItemSuffix,
  Chip,
  Card,
} from "@material-tailwind/react";

import {
  Drawer,
  Button,
  Typography,
  IconButton,
} from "@material-tailwind/react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ApplicationFormAction } from "../store/applicationFormData_Slice";
import { validationActions } from "../store/validationSlice";
import axios from "axios";
import MyContext from "../context/MyContext";
import toast from "react-hot-toast";

const NavNavLink = (props) => {
  const { isFormValid, current } = useSelector((state) => state.validation);

  const dispatch = useDispatch();
  const navigateClickHandler = (e) => {
    dispatch(validationActions.setIsTouched());
    if (!isFormValid) {
      if (props.id > current) {
        e.preventDefault();
        props.state((prev) => !prev);
      } else {
        dispatch(validationActions.reset());
      }
    } else {
      dispatch(validationActions.setSectionValidity(current));
      dispatch(validationActions.reset());
    }
  };

  return (
    <NavLink to={props.to} onClick={navigateClickHandler} end>
      <div className={`flex space-x-2 items-center p-4 rounded-l-full `}>
        <img src={props.src} className={`w-6`} alt="img" />
        <p>{props.title}</p>
      </div>
    </NavLink>
  );
};

function ApplicationLayout({ children }) {
  const dispatch = useDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const {
    isApplicationFormValid,
    isFormValid,
    current,
    next,
    prev,
    isTouched,
  } = useSelector((state) => state.validation);
  const context = useContext(MyContext);
  const { transformedData2, apiFormData, setApiFormData } = context;
  console.log(apiFormData);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");
    console.log(token);
    if (token == null) {
      navigate("/application_login");
      // toast.error("Please Login to access this page . ");
    }
    // if (apiFormData?.is_submit == "yes") {
    //   // console.log("hello");
    //   navigate("/payment_page");
    // }
  }, []);

  // useEffect(() => {
  //   if (apiFormData?.is_submit == "yes") {
  //     // console.log("hello");
  //     // navigate("/payment_page");
  //     // toast.error("Please Login to access this page . ");
  //     dispatch(validationActions.setCurrent(3));
  //     dispatch(validationActions.setNext("/"));
  //     dispatch(validationActions.setPrev("/payment_page"));
  //   }
  // }, [dispatch]);
  console.log(current);
  const [showModal, setShowModal] = useState(false);
  const { applicationFormData } = useSelector((state) => state.applicationData);
  const hasError = isTouched && current === 3 && !isApplicationFormValid;
  const [showPopout, setShowPopout] = useState(false);
  const goToNextHandler = () => {
    dispatch(validationActions.setIsTouched());
    if (isFormValid && current !== 3) {
      window.scrollTo(0, 0);
      navigate(next);
      dispatch(validationActions.setSectionValidity(current));
      dispatch(validationActions.reset());
    } else if (isFormValid && current === 5 && isApplicationFormValid) {
      console.log("success");

      const data = { ...applicationFormData };
      delete data.Gallery;
      submitForm(JSON.stringify(data));
    } else {
      setShowPopout((prev) => !prev);
    }
  };

  const goToPrevHandler = () => {
    window.scrollTo(0, 0);
    navigate(prev);

    dispatch(validationActions.reset());
    if (isFormValid) {
      dispatch(validationActions.setSectionValidity(current));
    }
  };

  const removeModalHandler = () => {
    dispatch(ApplicationFormAction.finalReset());
    dispatch(validationActions.finalReset());
    setShowModal(false);
    document.body.style.overflow = "auto";
    setTimeout(() => {
      navigate("/");
    }, 500);
  };

  console.log("", transformedData2);

  const { basicData, academicInfo } = useSelector(
    (state) => state.applicationData.applicationFormData
  );

  const transformedData = {
    institution_id: basicData["Institute"] || "", // Assuming a fixed institution ID
    student_name: basicData["Student Name"] || "",
    gender: basicData["Gender"] || "",
    dob: basicData["Date of Birth"] || "",
    religion: basicData["Religion"] || "",
    nationality: basicData["Country of Origin"] || "",
    father_name: basicData["Father Name"] || "",
    mother_name: basicData["Mother Name"] || "",
    email: "satyapal@gmail.com", // Add email if available
    mobile_num: basicData["Mobile Number"] || "",
    what_app_num: basicData["Whatsapp Number"] || "",
    guardians_contact: basicData["Guardian Contact Number"] || "",
    relation: basicData["Relation"] || "",
    guardian_name: basicData["Guardian Name"] || "",
    caste: basicData["Caste"] || "",
    adhar_number: basicData["Aadhar Number"] || "",
    profile_image: basicData["Upload Your Picture"] || "",
    signature: basicData["Upload Signature"] || "",
    added_by: basicData["Name"] || "",

    academic_year: 2024, // Static year for now
    course: 3, // Assuming Course ID (change as needed)
    subjects: academicInfo["Academic Subjects"]?.join(", ") || "",
    last_exam: "12th", // Modify based on actual last exam
    mark_obtain: academicInfo["Marks Obtained"] || "",
    last_percentage: academicInfo["Percentage"] || "",
    last_exam_marksheet: academicInfo["Upload Last Exam Marksheet"] || "",
    aadhar_front_image: academicInfo["Upload Aadhar Front"] || "",
    aadhar_back_image: academicInfo["Upload Aadhar Back"] || "",
    class_10th_marksheet: academicInfo["Class X Marksheet"] || "",
    class_12th_marksheet: academicInfo["Class XII Marksheet"] || "",

    pincode: basicData["Pincode"] || "",
    district: basicData["District"] || "",
    city: basicData["District"] || "", // Assuming city = district (modify if needed)
    state: "Uttar Pradesh", // Assuming static state
    permanent_address: basicData["Permamnent Address"] || "",
    local_address: basicData["Local Address"] || "",
    village: basicData["Village"] || "",
    post_office: basicData["Post Office"] || "",
    tehsil: basicData["Tehsil"] || "",
    block: basicData["Block"] || "",
    police_station: basicData["Police Station"] || "",
  };

  const [open, setOpen] = React.useState(false);
  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  const formSubmit = () => {
    const id = toast.loading("Submitting Your Application ...");
    console.log("Layout", transformedData);

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/student/save-student-info",
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      data: {
        college_id: academicInfo["Institute"] || 1, // Map to institution_id or set default
        student_name: basicData["Student Name"] || "",
        gender: basicData["Gender"] || "",
        dob: basicData["Date of Birth"] || "",
        religion: basicData["Religion"] || "",
        nationality: basicData["Country of Origin"] || "",
        father_name: basicData["Father Name"] || "",
        mother_name: basicData["Mother Name"] || "",
        email: basicData["Email"] || "",
        mobile_num: basicData["Mobile Number"] || "",
        what_app_num: basicData["Whatsapp Number"] || "",
        guardians_contact: basicData["Guardian Contact Number"] || "",
        relation: basicData["Relation"] || "",
        guardian_name: basicData["Guardian Name"] || "",
        caste: basicData["Caste"] || "",
        adhar_number: basicData["Aadhar Number"] || "",
        profile_image: basicData["Upload Your Picture"] || "",
        signature: basicData["Upload Signature"] || "",
        academic_year: 2024, // Static year
        course_id: 3, // Assuming Course ID
        semester_id: academicInfo["Semester"] || 1, // Add semester_id, map or set default
        subjects: academicInfo["Academic Subjects"] || "",
        last_exam: "12th", // Modify as needed
        mark_obtain: academicInfo["Marks Obtained"] || "",
        last_percentage: academicInfo["Percentage"] || "",
        last_exam_marksheet: academicInfo["Upload Last Exam Marksheet"] || "",
        aadhar_front_image: academicInfo["Upload Aadhar Front"] || "",
        aadhar_back_image: academicInfo["Upload Aadhar Back"] || "",
        class_10th_marksheet: academicInfo["Class X Marksheet"] || "",
        class_12th_marksheet: academicInfo["Class XII Marksheet"] || "",
        pincode: basicData["Pincode"] || "",
        district: basicData["District"] || "",
        city: basicData["District"] || "", // Adjust if city is separate
        state: "Uttar Pradesh", // Static state
        permanent_address: basicData["Permanent Address"] || "",
        local_address: basicData["Local Address"] || "",
        village: basicData["Village"] || "",
        post_office: basicData["Post Office"] || "",
        tehsil: basicData["Tehsil"] || "",
        block: basicData["Block"] || "",
        police_station: basicData["Police Station"] || "",
        academic_fee: academicInfo["Academic Fee"] || 15000, // Map or set default
        admission_fee: academicInfo["Admission Fee"] || 2000, // Map or set default
        total_fee: academicInfo["Total Fee"] || 17000, // Map or set default
        payed_amount: academicInfo["Payed Amount"] || 10000, // Map or set default
        payment_mode: academicInfo["Payment Mode"] || "UPI", // Map or set default
        payment_date: academicInfo["Payment Date"] || "2024-06-01", // Map or set default
        added_by: basicData["Name"] || "",
        entrance_exam_date: academicInfo["Entrance Exam Date"] || "",
        entrance_exam_name: academicInfo["Entrance Exam Name"] || "",
        entrance_exam_rank: academicInfo["Entrance Exam Rank"] || "",
        entrance_exam_roll_no: academicInfo["Entrance Exam Roll No"] || "",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response?.data);
        setApiFormData(response?.data?.student);
        handlePayment();
        setTimeout(() => {
          toast.success("Application Form Submitted Successfully", { id });
        }, 1000);
        // navigate("/payment_page");
        goToNextHandler();
      })
      .catch((error) => {
        console.log(error);
        toast.error("Something Went Wrong, Please Try Again", { id });
      });
  };

  const logout = () => {
    const id = toast.loading("Logging Out ...");
    sessionStorage.removeItem("token");
    setApiFormData(null);
    sessionStorage.removeItem("applicationData");

    toast.success("Logout Succesfull", { id });
    setTimeout(() => {
      navigate("/application_login");
    }, 1000);
  };

  const paymentAmount = JSON.parse(sessionStorage.getItem("fee")).fee; // 10% of the total fee

  // Sample Data (Replace with dynamic data)
  const studentName = "John Doe";
  const instituteName = "XYZ Institute of Technology";
  const courseName = "B.Tech in Computer Science";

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
        updatePaymentStatus(response.razorpay_payment_id, paymentAmount);
        // navigate("/student_login");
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

  const updatePaymentStatus = async (paymentId, amount) => {
    const id = toast.loading("Updating Payment Status ...");
    try {
      const response = await axios.post(
        "https://admin.babuedu.com/api/final-payment",
        {
          payment_id: paymentId,
          // payment_mode: paymentId,
          payed_amount: amount, // Assuming apiFormData contains student ID
        },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );
      console.log(response.data);
      toast.success("Payment status updated successfully", { id });
    } catch (error) {
      console.error("Error updating payment status:", error);
      toast.error("Failed to update payment status", { id });
    }
  };

  return (
    <>
      <Navbar />
      <div className="md:grid md:grid-cols-12">
        <div className="col-span-2 py-3 relative bg-gray-200 h-full">
          <div className="lg:sticky lg:top-[85px] w-full ">
            <div>
              <div className="lg:flex  hidden flex-col w-full gap-4">
                <h1 className="text-2xl font-semibold">Application Form</h1>
                <List className="my-2 p-0 application_nav">
                  <NavNavLink
                    id={0}
                    to="/basic_info"
                    title="Basic Information"
                    src={"/assets/icon/one.png"}
                    state={setShowPopout}
                  />
                  <NavNavLink
                    id={1}
                    to="/academic_info"
                    title="Academic Information"
                    src={"/assets/icon/two.png"}
                    state={setShowPopout}
                  />
                  <NavNavLink
                    id={2}
                    to="/review_application"
                    title="Review and Submit"
                    src={"/assets/icon/three.png"}
                    state={setShowPopout}
                  />
                  {/* <NavNavLink
                    id={3}
                    to="/payment_page"
                    title="Payment & Final Submit"
                    src={"/assets/icon/four.png"}
                    state={setShowPopout}
                  /> */}
                  <div className="flex justify-center mt-4 px-3">
                    <Button
                      onClick={logout}
                      color="red"
                      className="p-2 text-lg"
                      size="sm"
                      fullWidth
                    >
                      Logout
                    </Button>
                  </div>
                </List>
              </div>
              <div className="lg:hidden flex justify-between">
                <h1 className="text-2xl sont-semibold">Application Form</h1>
                <React.Fragment>
                  <Button onClick={openDrawer}>Open Drawer</Button>
                  <Drawer open={open} onClose={closeDrawer}>
                    <div className="mb-2 flex items-center justify-between p-4">
                      <Typography variant="h5" color="blue-gray">
                        Material Tailwind
                      </Typography>
                      <IconButton
                        variant="text"
                        color="blue-gray"
                        onClick={closeDrawer}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="h-5 w-5"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      </IconButton>
                    </div>
                    <List>
                      <NavLink to="/">
                        <ListItem>
                          <ListItemPrefix>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M2.25 2.25a.75.75 0 000 1.5H3v10.5a3 3 0 003 3h1.21l-1.172 3.513a.75.75 0 001.424.474l.329-.987h8.418l.33.987a.75.75 0 001.422-.474l-1.17-3.513H18a3 3 0 003-3V3.75h.75a.75.75 0 000-1.5H2.25zm6.04 16.5l.5-1.5h6.42l.5 1.5H8.29zm7.46-12a.75.75 0 00-1.5 0v6a.75.75 0 001.5 0v-6zm-3 2.25a.75.75 0 00-1.5 0v3.75a.75.75 0 001.5 0V9zm-3 2.25a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </ListItemPrefix>
                          Dashboard
                        </ListItem>{" "}
                      </NavLink>
                      <NavLink to="/">
                        <ListItem>
                          <ListItemPrefix>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M7.5 6v.75H5.513c-.96 0-1.764.724-1.865 1.679l-1.263 12A1.875 1.875 0 004.25 22.5h15.5a1.875 1.875 0 001.865-2.071l-1.263-12a1.875 1.875 0 00-1.865-1.679H16.5V6a4.5 4.5 0 10-9 0zM12 3a3 3 0 00-3 3v.75h6V6a3 3 0 00-3-3zm-3 8.25a3 3 0 106 0v-.75a.75.75 0 011.5 0v.75a4.5 4.5 0 11-9 0v-.75a.75.75 0 011.5 0v.75z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </ListItemPrefix>
                          Analytics
                          <ListItemSuffix>
                            <Chip
                              value="5"
                              size="sm"
                              color="green"
                              className="rounded-full"
                            />
                          </ListItemSuffix>
                        </ListItem>{" "}
                      </NavLink>
                      <NavLink to="/">
                        <ListItem>
                          <ListItemPrefix>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M6.912 3a3 3 0 00-2.868 2.118l-2.411 7.838a3 3 0 00-.133.882V18a3 3 0 003 3h15a3 3 0 003-3v-4.162c0-.299-.045-.596-.133-.882l-2.412-7.838A3 3 0 0017.088 3H6.912zm13.823 9.75l-2.213-7.191A1.5 1.5 0 0017.088 4.5H6.912a1.5 1.5 0 00-1.434 1.059L3.265 12.75H6.11a3 3 0 012.684 1.658l.256.513a1.5 1.5 0 001.342.829h3.218a1.5 1.5 0 001.342-.83l.256-.512a3 3 0 012.684-1.658h2.844z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </ListItemPrefix>
                          Sales
                        </ListItem>{" "}
                      </NavLink>
                      <NavLink to="/">
                        <ListItem>
                          <ListItemPrefix>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </ListItemPrefix>
                          Profile
                        </ListItem>{" "}
                      </NavLink>
                      <NavLink to="/">
                        <ListItem>
                          <ListItemPrefix>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="h-5 w-5"
                            >
                              <path
                                fillRule="evenodd"
                                d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </ListItemPrefix>
                          Tables
                        </ListItem>{" "}
                      </NavLink>
                    </List>
                    <Button className="mt-3 ml-5" size="sm">
                      Documentation
                    </Button>
                  </Drawer>
                </React.Fragment>
              </div>
            </div>
          </div>
        </div>
        <div className=" md:col-span-10">
          <div className="w-full h-full col-span-8 p-5">
            <div className="flex flex-col ">
              {children}

              {current !== 3 && (
                <>
                  <div className="flex flex-col items-center justify-center mt-5">
                    <div>
                      <Checkbox
                        defaultChecked
                        label="I hereby declare that the foregoing particulars are correct and I agree that admission may be granted to me on the
                        conditions and rules of the Institute and calender of the University or such modifications thereof as
                        made by the authorities concerned from time to time. I understand that my admission may be cancelled and fee paid by me
                        If any of the particulars given by me in this application are subsequently found to be wrong.
                        I will not be allowed to appear in the examination in case my attendance stands below 75%.
                        My name may be rusticated or expelled from the institute if I directly or indirectly take part in any unwanted activities like
                        Ragging or strike in the Institute/University."
                      />
                    </div>
                  </div>
                  {hasError && (
                    <Card className="mt-4">
                      <p className="text-red-500 px-2 text-xs md:text-sm mt-2 ">
                        You have missed some section please complete them!
                      </p>
                    </Card>
                  )}
                  {error && (
                    <Card className="mt-4">
                      <p className="text-red-500 px-2 text-xs md:text-sm mt-2 ">
                        {error}
                      </p>
                    </Card>
                  )}
                  <div className="mx-auto w-max py-12 space-x-4 text-sm md:text-base">
                    {current !== 0 && (
                      <Button
                        variant="standard"
                        className="w-32 py-2 md:py-3 hover:bg-deepBlue  duration-300 "
                        onClick={goToPrevHandler}
                      >
                        Back
                      </Button>
                    )}

                    <Button
                      variant="gradient"
                      className={`bg-deepBlue text-white     hover:bg-opacity-90 ${
                        isSubmitting ? "cursor-not-allowed" : ""
                      }`}
                      onClick={current !== 2 ? goToNextHandler : formSubmit}
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : current !== 3
                        ? "Save & Continue"
                        : "Cmplete Applicatio Form"}
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ApplicationLayout;
