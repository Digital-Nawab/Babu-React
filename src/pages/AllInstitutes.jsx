import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import Institutes from "../component/home/Institutes";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoCallSharp, IoMailUnread } from "react-icons/io5";
import { NavLink } from "react-router-dom";
import { FaLocationArrow, FaWhatsapp } from "react-icons/fa";
import axios from "axios";

function AllInstitutes() {
  const [instituteData, setInstituteData] = useState([]);

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://babugroup.digitalnawab.com/api/tool/institution-list",
      headers: {
        "Content-Type": "application/json",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data?.institution);
        setInstituteData(response.data?.institution);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <Layout>
      <div className="mb-[200px]">
        <section
          className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
          style={{
            backgroundImage: 'url("/assets/img/banners/institutes.jpg")',
          }}
        ></section>
        <div>
          {/* <h1 className="text-4xl font-bold">Insitutes</h1> */}
          {/* <Institutes /> */}
        </div>

        <section className="container !bg-[#fff]">
          <div className="grid grid-cols-3 gap-4">
            {instituteData?.map((item, index) => {
              return (
                <NavLink to="/institute_detail">
                  <div className="border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl ">
                    <div className="">
                      <div className="overflow-hidden">
                        <img src="https://placehold.co/600x400/png" alt="" />
                      </div>
                      <div className="grid grid-cols-6 p-2 items-center min-h-[100px]">
                        <h1 className="col-span-4 text-lg font-semibold text-blue-gray-900">
                          {item?.institution_name}
                        </h1>
                        <h3 className="col-span-2 text-end font-semibold">
                          Estd: 2003
                        </h3>
                      </div>
                      <div className="grid grid-cols-6 p-2 min-h-[100px]">
                        <h1 className="col-span-4 ">
                          {item?.institution_address}
                        </h1>
                        <div className="col-span-2 flex justify-end text-3xl items-center ">
                          <FaMapLocationDot />
                        </div>
                      </div>
                      <div className="grid grid-cols-6 p-2">
                        <div className="col-span-4 flex items-center gap-2 text-lg underline">
                          <IoMailUnread />
                          <NavLink className='truncate' to="mailto:babu@babu.babu">
                            {item?.institution_email}
                          </NavLink>
                        </div>
                        <div className="col-span-2 flex justify-end text-lg items-center ">
                          <NavLink
                            className="flex gap-2 items-center "
                            to="tel:+1234567890"
                          >
                            <IoCallSharp /> {item?.institution_contact}
                          </NavLink>
                        </div>
                      </div>
                      <div className="grid grid-cols-2">
                        <NavLink className="bg-green-700 text-[#fff] hover:bg-green-800 transition-all flex hover:text-white items-center px-2 py-2 gap-1 ">
                          <div className="text-2xl ">
                            <FaWhatsapp />
                          </div>
                          <h2 className="text-md font-semibold text-white">
                            Whatsapp Now
                          </h2>
                        </NavLink>
                        <NavLink className="bg-blue-700 hover:bg-blue-800 transition-all  text-[#fff] flex hover:text-white items-center px-2 py-2 gap-2 ">
                          <div className="text-xl">
                            <FaLocationArrow />
                          </div>
                          <h2 className="text-md font-semibold text-white">
                            Know More
                          </h2>
                        </NavLink>
                      </div>
                    </div>
                  </div>
                </NavLink>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default AllInstitutes;
