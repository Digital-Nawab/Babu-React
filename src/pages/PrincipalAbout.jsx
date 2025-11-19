import React from "react";
import Layout from "../layout/Layout";

function PrincipalAbout() {
  return (
    <Layout>
      <div className="inner-page-scheme">
        <div className="">
          <section
            className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
            style={{
              backgroundImage: 'url("/assets/img/banners/about1.jpg")',
            }}
          ></section>
        </div>

        <div className="container mt-5">
          <div className="row">
            <div className="bg-white py-8 px-6 my-4  rounded-lg ">
              <div className="grid grid-cols-8 shadow-sm py-4">
                {/* Director's Image */}
                <div className=" md:col-span-2 col-span-8 p-4 overflow-hidden flex items-center ">
                  <img
                    src="/assets/img/principal.jpg"
                    alt="Dal Bahadur Singh"
                    className="w-full h-full object-cover border-3 border-black p-[3px]"
                  />
                </div>
                {/* Director's Message Content */}
                <div className="md:col-span-6 col-span-8 px-8">
                  {/* <h2 className="text-2xl font-bold mb-4">Director's Message</h2> */}
                  <div className="director-details text-left">
                    <h2>Dr. Rita Singh Rathore</h2>
                    <p>(Principal/Director)</p>
                    <ul className="mt-4">
                      <li className="text-left text-[17px] my-3">
                        Babu Jayashankar Gaya Prasad Postgraduate College,
                        Sumerpur-Unnao
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Bhim Singh Institute of Higher Education,
                        Gosaiganj, Ghusramauganj-Raebareli
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Ramnath Singh College, Mohanganj-Unnao
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Jogendra Prasad B.Ed. College, Jais-Ataur,
                        Raebareli
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Jaiprakash Narayan Law College, Sumerpur-Unnao
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Shivaprasad Sharma College, Lalganj-Raebareli
                      </li>
                      <li className="text-left text-[17px] my-3">
                        Babu Kunwar Akshay Singh College, Shepur
                        Samodha-Raebareli
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" container bg-white py-8 px-6 my-4 shadow-none rounded-lg ">
          {/* Director's Message */}
          <div className="director-message">
            <h2>Dear Student's ,</h2>
            <p className="text-[17px]">
              &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;From
              a modest beginning in 2004 has now grown into a fully integrated
              educational environment as one of the most reputed Institute of
              the district. The guiding philosophy of the college, throughout,
              has been "creation of knowledge" , influencing study, teaching
              practices and integrate efficiently The obiective of imparting
              education, combined with creation, dissemination and application
              of knowledge are being met in an integrated form, to create a
              synergetic impact.
            </p>
            <p className="text-[17px]">
              &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;The
              institute forters and nurtures knowledge with other co-curricular
              activities. It includes "Human Values and Professional Ethics" in
              the students which help them make decisions and create path that
              are good not only for them, but also are good for the society, for
              the nation, and for the world as whole. Same way other multiple
              activities are also exists{" "}
              <b>
                like, various indoor and outdoor sports activities, cultural
                events, students I.Q. development programmes, seminars,
                exhibitions, debates etc
              </b>
              .
            </p>
            <p className="text-[17px]">
              To fulfill its mission in new and powerful ways, each member of
              organization strives to achieve excellence in every endeavour be
              it education, research, consulting or training by making
              continuous improvements in curricula and pedagogical tools.
              Standard library, computing and other educational and recreational
              facilities aid and enrich the process of learning..
            </p>
            <div className="w-full">
                <h5 className="text-right text-lg font-semibold">Dr. Rita Singh Rathore (Principal/Director)</h5>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default PrincipalAbout;
