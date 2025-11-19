import React from "react";
import { Avatar, Badge } from "@material-tailwind/react";
import Heading from "../Heading";

function Personal_Info({data}) {
  // console.log(data)
  return (
    <div className="container-fluid mb-5">
      <div className="my-4 mx-3">
        <Heading title="personal info" />
        <div className="grid md:grid-cols-3 grid-cols-1 gap-y-[40px]">
          <div className="flex justify-start items-center ">
            <div className="flex items-center gap-3">
              <Badge
                placement="top-end"
                overlap="circular"
                color="green"
                withBorder
              >
                <Avatar
                  size="lg"
                  src={data?.img}
                  alt="avatar"
                />
              </Badge>
              <div className="flex flex-col items-center gap-1">
                <h2 className="text-md font-semibold">{data?.name}</h2>
                <h3 className="text-md text-center">{data?.email}</h3>
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Gender :</h1>
                <h2 className="text-md text-gray-700">{data?.gender}</h2>
              </div>
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Date Of Birth :</h1>
                <h2 className="text-md text-gray-700">{data?.dob}</h2>
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Religion :</h1>
                <h2 className="text-md text-gray-700">{data?.religion}</h2>
              </div>
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Nationality :</h1>
                <h2 className="text-md text-gray-700">{data?.nationality}</h2>
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Father Name :</h1>
                <h2 className="text-md text-gray-700">{data?.father}</h2>
              </div>
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Mother Name :</h1>
                <h2 className="text-md text-gray-700">{data?.mother}</h2>
              </div>
            </div>
          </div>
          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Contact No. :</h1>
                <h2 className="text-md text-gray-700">{data?.contact}</h2>
              </div>
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">
                  Guardian Contact No. :
                </h1>
                <h2 className="text-md text-gray-700">{data?.guardian_no}</h2>
              </div>
            </div>
          </div>

          <div className="flex justify-start items-center ">
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Caste :</h1>
                <h2 className="text-md text-gray-700">{data?.caste}</h2>
              </div>
              <div className="flex items-center gap-[10px]">
                <h1 className="text-md font-semibold  ">Aadhar No. :</h1>
                <h2 className="text-md text-gray-700">{data?.aadhar}</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Personal_Info;
