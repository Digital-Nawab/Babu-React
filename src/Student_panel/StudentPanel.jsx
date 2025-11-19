import React, { useContext, useEffect, useState } from "react";
import StudentLayout from "../layout/StudentLayout";
import Personal_Info from "./student_component/dashboard/Personal_Info";
import Academic_Info from "./student_component/dashboard/Academic_Info";
import Finances from "./student_component/dashboard/Finances";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import MyContext from "../context/MyContext";

function StudentPanel() {
  const navigate = useNavigate();
  const context = useContext(MyContext);
  const {  personal_Info, getPersonalData } = context;
  useEffect(() => {
    const token = window.localStorage.getItem("panelToken");
    if (!token) {
      navigate("/");
      toast.error("Please Login To Access This Page");
    }
  }, []);

  console.log(personal_Info);

  const personal = {
    name: personal_Info?.student_name,
    email: personal_Info?.email,
    gender: personal_Info?.gender,
    dob: personal_Info?.dob,
    religion: personal_Info?.religion,
    nationality: personal_Info?.nationality,
    father: personal_Info?.father_name,
    mother: personal_Info?.mother_name,
    contact: personal_Info?.mobile_num,
    guardian_no: personal_Info?.guardians_contact,
    caste: personal_Info?.caste,
    aadhar: personal_Info?.adhar_number,
    img: `https://admin.babuedu.com/${personal_Info?.profile_image}`,
  };

  const academic = {
    course: personal_Info?.academy?.course,
    institute: personal_Info?.institution_name,
    subject: personal_Info?.academy?.subjects,
  };

  const finance = {
    academic: personal_Info?.academic_fee,
    admission: personal_Info?.admission_fee,
    total: personal_Info?.total_fee,
    other: personal_Info?.other_charges,
    final: personal_Info?.final_fee,
    payable: personal_Info?.final_fee,
    pincode: personal_Info?.address?.pincode,
    district: personal_Info?.address?.district,
    city: personal_Info?.address?.city,
    state: personal_Info?.address?.state,
    permanent: personal_Info?.address?.permanent_address,
  };

  console.log(personal);

  return (
    <>
      <StudentLayout>
        <Personal_Info data={personal} />
        <Academic_Info data={academic} />
        <Finances data={finance} />
      </StudentLayout>
    </>
  );
}

export default StudentPanel;
