import React, { useEffect, useState } from "react";
import MyContext from "./MyContext";
import axios from "axios";
import { useSelector } from "react-redux";

function MyState({ children }) {
  const [institutionList, setInstitutionList] = useState();

  const data = useSelector(
    (state) => state.applicationData.applicationFormData
  );
  console.log("Data", data);
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/tool/colleges",
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data.data);
        setInstitutionList(response?.data?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [acedim_course, setAcedim_course] = useState();

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://admin.babuedu.com/api/tool/academic-course/${data?.academicInfo?.Institute}`,
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data.data);
        setAcedim_course(response.data.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [data?.academicInfo?.Institute]);

  const [courseSub, setCourseSub] = useState();

  useEffect(() => {
    // console.log("Hello bhai")
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `https://admin.babuedu.com/api/tool/academic-subject/${data?.academicInfo?.Course}`,
      headers: {
        "Content-Type": "application/json",
      },
      mode: "cors",
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data.data);
        setCourseSub(response.data.data);
      })
      .catch((error) => {
        console.log(error?.response?.data);
        // setCourseSub(error?.response?.data);
      });
  }, [data?.academicInfo?.Course]);

  const [apiFormData, setApiFormData] = useState(
    JSON.parse(sessionStorage.getItem("applicationData"))
  );
  console.log(apiFormData);

  const [panelData, setPanelData] = useState(
    JSON.parse(localStorage?.getItem("panelData"))
  );

  const { basicData, academicInfo } = useSelector(
    (state) => state.applicationData.applicationFormData
  );

  const [transformedData2, setTransformedData] = useState([]);

  useEffect(() => {
    const Data = {
      profile_image: (basicData["Upload Your Picture"] || [])[0]?.src || "",
      signature: (basicData["Upload Signature"] || [])[0]?.src || "",
      last_exam_marksheet:
        (academicInfo["Upload Last Exam Marksheet"] || [])[0]?.src || "",
      aadhar_front_image:
        (academicInfo["Upload Aadhar Front"] || [])[0]?.src || "",
      aadhar_back_image:
        (academicInfo["Upload Aadhar Back"] || [])[0]?.src || "",
      class_10th_marksheet:
        (academicInfo["Class X Marksheet"] || [])[0]?.src || "",
      class_12th_marksheet:
        (academicInfo["Class XII Marksheet"] || [])[0]?.src || "",
    };
    // setTransformedData(Data);
  }, [basicData, academicInfo]);

  const [signupUserData, setSignupUserData] = useState(
    sessionStorage.getItem("signuUpUser") || null
  );

  const [personal_Info, setPersonal_Info] = useState();

  const getPersonalData = () => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/student/personal-info",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("panelToken")}`,
      },
    };

    axios
      .request(config)
      .then((response) => {
        // console.log(response.data.student);
        setPersonal_Info(response?.data?.student);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  useEffect(() => {
    getPersonalData();
  }, []);

  return (
    <MyContext.Provider
      value={{
        institutionList,
        acedim_course,
        courseSub,
        setApiFormData,
        apiFormData,
        setTransformedData,
        transformedData2,
        setSignupUserData,
        signupUserData,
        panelData,
        setPanelData,
        personal_Info,
        getPersonalData,
      }}
    >
      {children}
    </MyContext.Provider>
  );
}

export default MyState;
