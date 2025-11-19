import React from "react";
import Layout from "../layout/Layout";

function DirectorAbout() {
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
                <div className=" col-span-8 md:col-span-2 p-4 overflow-hidden flex items-center ">
                  <img
                    src="/assets/img/director.jpg"
                    alt="Dal Bahadur Singh"
                    className="w-full h-full object-cover border-3 border-black p-[3px]"
                  />
                </div>
                {/* Director's Message Content */}
                <div className="md:col-span-6 col-span-8 px-8">
                  {/* <h2 className="text-2xl font-bold mb-4">Director's Message</h2> */}
                  <div className="director-details text-left">
                    <h2>Dal Bahadur Singh</h2>
                    <p>(Director and Founder)</p>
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
        <div className= " container bg-white py-8 px-6 my-4 shadow-none rounded-lg ">
          {/* Director's Message */}
          <div className="director-message">
            <h2>From The Director's Pen</h2>
            <p className="text-[17px]">
            &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;This institution, part of the Babu group, is committed to
              providing value-based education that embraces cultural diversity,
              individuality, and intellectual growth. Under the dynamic
              leadership of our dedicated principal and skilled faculty, we
              continuously strive to achieve these goals through innovative and
              modern educational methods, sports, and cultural programs.
            </p>
            <p className="text-[17px]">
            &ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;&ensp;In recent years, our college has become one of the district's
              premier higher education institutions, receiving numerous awards
              and recognitions from the state and university. As students, your
              goal is to gain knowledge, but remember that success in life
              requires more than just academic achievement. <b>Success comes to
              those who strive for it, and not to those who give up. Waiting for
              success is as important as trying to achieve it.</b>
            </p>
            <p className="text-[17px]">
            I extend my best wishes to all of you for a successful future. I
              hope that your time at our institution will equip you with the
              skills and knowledge needed for a successful career, providing
              ample opportunities for a prosperous future.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default DirectorAbout;
