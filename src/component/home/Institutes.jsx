import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Institutes() {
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
        console.log(response);
        setInstituteData(response.data?.institution);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div>
      <div className=" schemes-services-bg" id="gss">
        <div className="container my-5 px-lg-0">
          <div className="facts px-lg-0">
            <div className="text-center mx-auto mb-4">
              <h1 className="center-title wow fadeInUp" data-wow-delay="0.5s">
                Our Institutes
              </h1>
            </div>
            <div className="row p-[20px]">
              {instituteData.map((data, index) => {
                return (
                  <NavLink
                    to="/institute_detail"
                    key={index}
                    className="government-ss-box wow fadeInUp"
                    data-wow-delay="0.1s"
                  >
                    <div className="row ">
                      <div className="col-12 government-ss-text flex justify-center items-center">
                        <h3 className="text-center">
                          {data?.institution_name}
                        </h3>
                        <span>12 - Cources.</span>
                      </div>
                    </div>
                  </NavLink>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Institutes;
