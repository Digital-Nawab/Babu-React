import React, { useContext, useEffect, useState } from "react";
import ApplicationLayout from "./ApplicationLayout";
import Input from "../utils/Input";
import Select from "../utils/Select";
import { Alert, Button, Checkbox } from "@material-tailwind/react";
import FileInput from "../utils/Fileinput";
import { useDispatch } from "react-redux";
import { validationActions } from "../store/validationSlice";
import MyContext from "../context/MyContext";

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

function BasicInfo() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(validationActions.setCurrent(0));
    dispatch(validationActions.setNext("/academic_info"));
    dispatch(validationActions.setPrev("/basic_info"));
  }, [dispatch]);

  const genderOptions = [
    { item: "Male", value: "male" },
    { item: "Female", value: "female" },
    { item: "Other", value: "other" },
  ];
  const nationalityOptions = [
    { item: "Indian", value: "indian" },
    { item: "Other", value: "other" },
  ];
  const casteOptions = [
    { item: "General", value: "gen" },
    { item: "OBC", value: "obc" },
    { item: "SC", value: "sc" },
    { item: "ST", value: "st" },
    { item: "Others", value: "others" },
  ];
  const religionOptions = [
    { item: "Hindu", value: "hinduism" },
    { item: "Muslim", value: "islam" },
    { item: "Christian", value: "christianity" },
    { item: "Judaism", value: "judaism" },
    { item: "Buddhist", value: "buddhism" },
    { item: "Other", value: "other" },
  ];

 
   const [apiFormData, setApiFormData] = useState(
      JSON.parse(sessionStorage.getItem("applicationData"))
    );
  console.log(apiFormData);
  return (
    <ApplicationLayout>
      <div>
        <div className="mb-4">
          <Alert
            icon={<Icon />}
            className="rounded-none border-l-4 border-[#c92e2e] bg-[#c92e2e]/10 md:font-medium text-[#c92e2e]"
          >
            You are making a request to the Institute officials to verify your
            details. If unsuccessful 'contact Institute'.
          </Alert>
        </div>
        <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
          Basic Information
        </h1>
        <hr className="border-t my-2 border-gray-300" />
        <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
          <Input
            id="basicData"
            className=""
            val={apiFormData.student_name}
            input={{
              type: "text",
              name: "name",
              placeholder: "Enter your name",
              readOnly:true
            }}
            label="Student Name"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="Name field is required!"
          />
          <Select
            id="basicData"
            className=" "
            label="Gender"
            options={genderOptions}
          />
          <Input
            id="basicData"
            className=""
            input={{
              type: "date",
              name: "dob",
              placeholder: "Date of Birth",
            }}
            label="Date of Birth"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="DOB field is required!"
          />
          <Select
            id="basicData"
            className=" "
            label="Religion"
            options={religionOptions}
          />
          <Select
            id="basicData"
            className=" "
            label="Country of Origin"
            options={nationalityOptions}
          />
          {/* <Input
            id="basicData"
            className=""
            input={{
              type: "text",
              name: "nationality",
              placeholder: "Country of Origin",
            }}
            label="Nationality"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          /> */}
          <Input
            id="basicData"
            className=""
            val={apiFormData?.email}
            input={{
              type: "email",
              name: "email",
              placeholder: "email@email.com",
              readOnly:true
            }}
            label="Email"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Input
            id="basicData"
            className=""
            val={apiFormData?.father_name}
            input={{
              type: "text",
              name: "father_name",
              placeholder: "Name Of Your Father",
              readOnly:true
            }}
            label="Father Name"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Input
            id="basicData"
            className=""
            val={apiFormData?.mother_name}

            input={{
              type: "text",
              name: "mother_name",
              placeholder: "Name Of Your Mother",
              readOnly:true
            }}
            label="Mother Name"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Input
            id="basicData"
            className=""
            input={{
              type: "tel",
              name: "mobile_no",
              placeholder: "Your Contact Number",
              maxLength: 12,
            }}
            label="Mobile Number"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Input
            id="basicData"
            className=""
            input={{
              type: "tel",
              name: "guardian_mobile_no",
              placeholder: "Your Guardian Contact Number",
              maxLength: "12",
            }}
            label="Guardian Contact Number"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Select
            id="basicData"
            className=" "
            label="Caste"
            options={casteOptions}
          />
          {/* <Input
            id="basicData"
            className=""
            input={{
              type: "text",
              name: "caste",
              placeholder: "Your Caste",
            }}
            label="Caste"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          /> */}
          <Input
            id="basicData"
            className=""
            input={{
              type: "tel",
              name: "aadhar_no",
              placeholder: "Your Aadhar Number",
            }}
            label="Aadhar Number"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
          <Input
            id="basicData"
            className=""
            input={{
              type: "tel",
              name: "w_number",
              placeholder: "Your Whatsapp Number",
            }}
            label="Whatsapp Number"
            validation={(value) => {
              return value.trim().length !== 0;
            }}
            errMsg="This field is required!"
          />
        </div>

        <div className="mt-5">
          <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
            Address Information
          </h1>
          <hr className="border-t my-2 border-gray-300" />

          <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
            <Input
              id="basicData"
              className="col-span-3"
              input={{
                type: "text",
                name: "permanent_address",
                placeholder: "Your Permanent Address",
              }}
              label="Permanent Address"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="Address field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "village",
                placeholder: "Your Village",
              }}
              label="Village"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "post_office",
                placeholder: "Your Post Office",
              }}
              label="Post Office"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "district",
                placeholder: "Your District",
              }}
              label="District"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "tehsil",
                placeholder: "Your Tehsil",
              }}
              label="Tehsil"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "block",
                placeholder: "Your Block",
              }}
              label="Block"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "police_station",
                placeholder: "Your Police Station",
              }}
              label="Police Station"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "tel",
                name: "pincode",
                placeholder: "Your Pincode",
              }}
              label="Pincode"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
          </div>
        </div>
        <div className="mt-5">
          <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
            Local Guardian Address (If Any)
          </h1>
          <hr className="border-t my-2 border-gray-300" />

          <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "relation",
                placeholder: "Your Relation with Them",
              }}
              label="Relation"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "relative_name",
                placeholder: "Your Relative Name",
              }}
              label="Guardian Name"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className=""
              input={{
                type: "text",
                name: "contact_number",
                placeholder: "Your Contact Number",
              }}
              label="Contact Number"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="basicData"
              className="col-span-3"
              input={{
                type: "text",
                name: "local_address",
                placeholder: "Your Local Address",
              }}
              label="Local Address"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="Address field is required!"
            />
          </div>

          <div className="my-5">
            <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
              Upload Profile Image and Signature
            </h1>
            <hr className="border-t my-2 border-gray-300" />
          </div>

          <div className="grid grid-cols-2 gap-5 ">
            <FileInput
              id="basicData"
              label="Upload Your Picture"
              title="Your Passport Size Image"
              text="Your Image should be clear and passport size "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*" }}
              className="col-span-1"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />{" "}
            <FileInput
              id="basicData"
              label="Upload Signature"
              title="Upload Your Signature"
              text="Your Signature should be clear  "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*" }}
              className="col-span-1"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
          </div>
        </div>
      </div>
    </ApplicationLayout>
  );
}

export default BasicInfo;
