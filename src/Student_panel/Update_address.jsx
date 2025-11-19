import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import StudentLayout from "../layout/StudentLayout";
import Heading from "./student_component/Heading";
import { Alert, Button, Checkbox, Input } from "@material-tailwind/react";
import MyContext from "../context/MyContext";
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

function Update_address() {
  const context = useContext(MyContext);
  const { personal_Info, getPersonalData } = context;
  console.log(personal_Info);
  // State for storing form data
  useEffect(()=>{
    getPersonalData()
  },[])
  const [formData, setFormData] = useState({
    pincode: personal_Info?.address?.pincode,
    district: personal_Info?.address?.district,
    state: personal_Info?.address?.state,
    city: personal_Info?.address?.city,
    permanent_address: personal_Info?.address?.permanent_address,
    local_address: personal_Info?.address?.local_address,
    village: personal_Info?.address?.village,
    post_office: personal_Info?.address?.post_office,
    tehsil: personal_Info?.address?.tehsil,
    block: personal_Info?.address?.block,
    police_station: personal_Info?.address?.police_station,
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async () => {
    console.log("Submitted Data:", formData);
    const id = toast.loading("Updating Address Info ....");

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/student/update-address",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("panelToken")}`,
      },
      data: formData,
    };

    try {
      const response = await axios.request(config);

      console.log("API Response:", response.data);
      toast.success(response.data.message,{id});
    } catch (error) {
      error?.response?.data?.errors?.forEach((item)=>{
        toast.error(item, {id})

      })
    }
  };

  return (
    <StudentLayout>
      <div className="container-fluid mb-5">
        <div className="my-4 mx-3">
          <Heading title="Update Your Address" />
          <Alert
            icon={<Icon />}
            className="rounded-none border-l-4 border-[#c92e2e] bg-[#c92e2e]/10 md:font-medium text-[#c92e2e]"
          >
            You are making a request to the Institute officials to update your
            details. If unsuccessful 'contact Institute'.
          </Alert>

          {/* Permanent Address */}
          <div className="border-b pb-1 mb-4 flex justify-start">
            <h1 className="uppercase font-semibold text-lg">
              Permanent Address
            </h1>
          </div>
          <div className="grid md:grid-cols-3 grid-cols-1 gap-[30px]">
            <div className="p-1 col-span-3">
              <Input
                variant="standard"
                required
                label="Permanent Address"
                name="permanent_address"
                value={formData.permanent_address}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Village"
                name="village"
                value={formData.village}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Post Office"
                name="post_office"
                value={formData.post_office}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Tehsil"
                name="tehsil"
                value={formData.tehsil}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Block"
                name="block"
                value={formData.block}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Police Station"
                name="police_station"
                value={formData.police_station}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="District"
                name="district"
                value={formData.district}
                onChange={handleChange}
              />
            </div>
            <div className="p-1">
              <Input
                variant="standard"
                required
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
              />
            </div>
            <div className="p-1 col-span-2">
              <Input
                variant="standard"
                required
                label="Local Address"
                name="local_address"
                value={formData.local_address}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Checkbox & Submit Button */}
          <div className="flex flex-col items-center justify-center mt-5">
            <Checkbox
              defaultChecked
              label="I hereby declare that the foregoing particulars are correct and I agree that admission may be granted to me on the conditions and rules of the Institute."
            />
            <Button
              variant="gradient"
              className="normal-case font-normal text-md"
              onClick={handleSubmit}
            >
              Make Update Request
            </Button>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}

export default Update_address;
