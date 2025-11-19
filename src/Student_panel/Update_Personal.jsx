import React, { useContext, useEffect, useState } from "react";
import StudentLayout from "../layout/StudentLayout";
import Heading from "./student_component/Heading";
import {
  Alert,
  Button,
  Input,
  Select,
  Option,
  Checkbox,
} from "@material-tailwind/react";
import MyContext from "../context/MyContext";
import axios from "axios";
import toast from "react-hot-toast";

function Icon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
    >
      <path
        fillRule="evenodd"
        d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Update_Personal() {
  const context = useContext(MyContext);
  const { personal_Info, getPersonalData } = context;
  console.log(personal_Info);

  useEffect(() => {
    getPersonalData();
  }, []);

  const [formData, setFormData] = useState({
    // institution_id: personal_Info?.institution_name,
    student_name: personal_Info?.student_name,
    gender: personal_Info?.gender,
    dob: personal_Info?.dob,
    religion: personal_Info?.religion,
    nationality: personal_Info?.nationality,
    father_name: personal_Info?.father_name,
    mother_name: personal_Info?.mother_name,
    mobile_num: personal_Info?.mobile_num,
    guardians_contact: personal_Info?.guardians_contact,
    relation: personal_Info?.relation,
    guardian_name: personal_Info?.guardian_name,
    caste: personal_Info?.caste,
    what_app_num: personal_Info?.what_app_num,
    adhar_number: personal_Info?.adhar_number,
    profile_image: "",
    signature: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      const file = files[0];
      const fileReader = new FileReader();
      console.log(file);

      fileReader.readAsDataURL(file);
      fileReader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          [name]: fileReader.result, // Preview for display purposes
        }));
      };
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    console.log(formData);
  };

  const updateData = async () => {
    const id = toast.loading("Updating Personal Info ....");
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/student/update-basic-info",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("panelToken")}`,
      },
      data: formData,
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
        setTimeout(() => {
          toast.success(response.data.message, { id });
        }, 1000);
        getPersonalData();
      })
      .catch((error) => {
        console.log(error);
        error?.response?.data?.errors?.map((item) => {
          toast.error(item, { id });
        });
      });
  };

  return (
    <StudentLayout>
      <div className="container-fluid mb-5">
        <div className="my-4 mx-3">
          <Heading title="Update Your Personal Information" />
          <Alert
            icon={<Icon />}
            className="rounded-none border-l-4 border-[#c92e2e] bg-[#c92e2e]/10 md:font-medium text-[#c92e2e]"
          >
            You are making a request to the Institute officials to update your
            details.
          </Alert>

          <div className="border-b pb-1 mb-4 flex justify-start">
            <h1 className="uppercase font-semibold text-lg">
              Personal Details
            </h1>
          </div>

          <div className="grid md:grid-cols-3 grid-cols-1 mb-12 gap-[30px]">
            <Input
              variant="standard"
              required
              label="Full Name"
              name="student_name"
              value={formData.student_name}
              onChange={handleChange}
            />
            <Select
              variant="standard"
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={(value) => setFormData({ ...formData, gender: value })}
            >
              <Option value="male">Male</Option>
              <Option value="female">Female</Option>
              <Option value="other">Other</Option>
            </Select>
            <Input
              variant="standard"
              required
              label="DOB"
              name="dob"
              placeholder="(dd/mm/yyyy)"
              value={formData.dob}
              onChange={handleChange}
            />
            <Select
              variant="standard"
              label="Religion"
              name="religion"
              value={formData.religion}
              onChange={(value) =>
                setFormData({ ...formData, religion: value })
              }
            >
              <Option value="hindu">Hindu</Option>
              <Option value="muslim">Muslim</Option>
              <Option value="sikh">Sikh</Option>
              <Option value="christian">Christian</Option>
              <Option value="jain">Jain</Option>
            </Select>
            <Input
              variant="standard"
              required
              label="Nationality"
              name="nationality"
              value={formData.nationality}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Father Name"
              name="father_name"
              value={formData.father_name}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Mother Name"
              name="mother_name"
              value={formData.mother_name}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Contact No."
              name="mobile_num"
              value={formData.mobile_num}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Guardian Contact No."
              name="guardians_contact"
              value={formData.guardians_contact}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Caste"
              name="caste"
              value={formData.caste}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Aadhar No."
              name="adhar_number"
              value={formData.adhar_number}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Whatsapp No."
              name="what_app_num"
              value={formData.what_app_num}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Guardian Name"
              name="guardian_name"
              value={formData.guardian_name}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Guardian Relation"
              name="relation"
              value={formData.relation}
              onChange={handleChange}
            />
            <Input
              variant="standard"
              required
              label="Guardian Contact No."
              name="guardians_contact"
              value={formData.guardians_contact}
              onChange={handleChange}
            />

            <div className="p-1">
              <div className="grid w-full  items-start gap-1.5">
                <label className="text-sm text-gray-800 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Profile Picture
                </label>
                <input
                  onChange={handleChange}
                  name="profile_image"
                  id="picture"
                  type="file"
                  className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-gray-400 file:border-0 file:bg-transparent file:text-gray-600 file:text-sm file:font-medium"
                />
              </div>
            </div>
            <div className="p-1">
              <div className="grid w-full  items-start gap-1.5">
                <label className="text-sm text-gray-800 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Signature
                </label>
                <input
                  onChange={handleChange}
                  name="signature"
                  id="picture"
                  type="file"
                  className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-gray-400 file:border-0 file:bg-transparent file:text-gray-600 file:text-sm file:font-medium"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center mt-5">
            <Checkbox
              defaultChecked
              label="I hereby declare that the foregoing particulars are correct."
            />
            <Button
              onClick={updateData}
              variant="gradient"
              className="normal-case font-normal text-md"
            >
              Make Update Request
            </Button>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}

export default Update_Personal;
