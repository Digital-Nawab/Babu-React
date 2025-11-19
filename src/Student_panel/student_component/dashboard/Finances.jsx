import React from "react";
import Heading from "../Heading";

function Finances({ data }) {
  console.log(data);
  return (
    <>
      <div className="container-fluid mb-5 ">
        <div className="my-4 mx-3">
          <div className="grid md:grid-cols-2 gap-[40px]">
            
            <div>
              <Heading title="Address" />
              <div className="flex justify-start items-center w-full">
                <div className="w-full  flex flex-col gap-[10px]">
                  <div className="flex items-center justify-start gap-[20px]">
                    <h1 className="text-md font-semibold  ">Pincode :</h1>
                    <h2 className="text-md text-gray-700">{data?.pincode}</h2>
                  </div>
                  <div className="flex  items-center justify-start gap-[20px]">
                    <h1 className="text-md font-semibold  ">District :</h1>
                    <h2 className="text-md text-gray-700">{data?.district}</h2>
                  </div>
                  <div className="flex items-center justify-start gap-[20px]">
                    <h1 className="text-md font-semibold  ">City :</h1>
                    <h2 className="text-md text-gray-700">{data?.city}</h2>
                  </div>
                  <div className="flex  items-center justify-start gap-[20px]">
                    <h1 className="text-md font-semibold  ">State :</h1>
                    <h2 className="text-md text-gray-700">{data?.state}</h2>
                  </div>
                  <div className="flex  items-center justify-start gap-[20px]">
                    <h1 className="text-md font-semibold  ">
                      Permanent Address :
                    </h1>
                    <h2 className="text-md text-gray-700">{data?.permanent}</h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Finances;
