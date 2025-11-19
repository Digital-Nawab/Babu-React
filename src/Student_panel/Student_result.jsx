import React from "react";
import StudentLayout from "../layout/StudentLayout";
import Heading from "./student_component/Heading";
import { Select, Option } from "@material-tailwind/react";

function Student_result() {
  return (
    <>
      <StudentLayout>
        <div className=" uppercase container-fluid mb-5 ">
          <div className=" uppercase my-4 mx-3">
            <div>
              <Heading title="Your Results" />
            </div>
            <div className=" uppercase grid md:grid-cols-3 gap-[20px]">
              <div className=" uppercase w-72">
                <Select label="Select Course">
                  <Option>Material Tailwind HTML</Option>
                  <Option>Material Tailwind React</Option>
                  <Option>Material Tailwind Vue</Option>
                  <Option>Material Tailwind Angular</Option>
                  <Option>Material Tailwind Svelte</Option>
                </Select>
              </div>
              <div className=" uppercase w-72">
                <Select label="Select Year">
                  <Option>Material Tailwind HTML</Option>
                  <Option>Material Tailwind React</Option>
                  <Option>Material Tailwind Vue</Option>
                  <Option>Material Tailwind Angular</Option>
                  <Option>Material Tailwind Svelte</Option>
                </Select>
              </div>
              <div className=" uppercase w-72">
                <Select label="Select Semester">
                  <Option>Material Tailwind HTML</Option>
                  <Option>Material Tailwind React</Option>
                  <Option>Material Tailwind Vue</Option>
                  <Option>Material Tailwind Angular</Option>
                  <Option>Material Tailwind Svelte</Option>
                </Select>
              </div>
            </div>
            <div className=" uppercase mt-5">
              <div className=" uppercase flex flex-col items-center justify-center p-4  bg-gray-50">
                <div className=" uppercase  w-full bg-white shadow rounded-lg p-6">
                  {/* Logo */}
                  <div className=" uppercase flex justify-center mb-2">
                    <img
                      src="https://www.babuinstitute.digitalnawab.com//assets/img/logo/logo.png"
                      alt="College Logo"
                      className=" uppercase w-16 h-16"
                    />
                  </div>

                  {/* Heading */}
                  <div className=" uppercase text-center mb-5">
                    <h1 className=" uppercase text-lg font-bold">
                      Babu Group of Institutions
                    </h1>
                    {/* <p className=" uppercase text-sm">(ACCREDITED A++ BY NAAC)</p> */}
                    <p className=" uppercase text-sm">INTERNET GENERATED COPY</p>
                    <p className=" uppercase text-sm font-bold">
                      RESULT SHEET : GRADE, CREDIT & SCORE
                    </p>
                    <p className=" uppercase text-sm">
                      Babu Group of Institutions , Univerity Full Address here
                    </p>
                  </div>

                  {/* Student Info */}
                  <div className=" uppercase mt-4">
                    <div className=" uppercase grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <p>
                        <span className=" uppercase font-bold">Roll No.: </span>
                        0000099999999
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Enrollment No.: </span>
                        9887657
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Name of Student: </span>
                        student_name
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Father's Name: </span>
                        father_name
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Mother's Name: </span>mother_name
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Name of Examination: </span>
                        BA Semester - I, EXAMINATION, DECEMBER - 2022-23
                      </p>
                      <p>
                        <span className=" uppercase font-bold">Subject: </span>
                        APPLICATION
                      </p>
                    </div>
                  </div>

                  {/* Result Table */}
                  <div className=" uppercase overflow-x-auto mt-4">
                    <table className=" uppercase min-w-full bg-white border border-gray-300">
                      <thead>
                        <tr>
                          <th className=" uppercase py-2 px-4 border-b">NAME OF PAPER</th>
                          <th className=" uppercase py-2 px-4 border-b">THEORY (MAX)</th>
                          <th className=" uppercase py-2 px-4 border-b">THEORY (OBT)</th>
                          <th className=" uppercase py-2 px-4 border-b">INTERNAL (MAX)</th>
                          <th className=" uppercase py-2 px-4 border-b">INTERNAL (OBT)</th>
                          <th className=" uppercase py-2 px-4 border-b">TOTAL (MAX)</th>
                          <th className=" uppercase py-2 px-4 border-b">TOTAL (OBT)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className=" uppercase py-2 px-4 border-b">
                            6620 - Essentials of Professional Communication
                            (BCA-101)
                          </td>
                          <td className=" uppercase py-2 px-4 border-b">70</td>
                          <td className=" uppercase py-2 px-4 border-b">41</td>
                          <td className=" uppercase py-2 px-4 border-b">30</td>
                          <td className=" uppercase py-2 px-4 border-b">25</td>
                          <td className=" uppercase py-2 px-4 border-b">100</td>
                          <td className=" uppercase py-2 px-4 border-b">76</td>
                        </tr>
                        <tr>
                          <td className=" uppercase py-2 px-4 border-b">
                            6620 - Essentials of Professional Communication
                            (BCA-101)
                          </td>
                          <td className=" uppercase py-2 px-4 border-b">70</td>
                          <td className=" uppercase py-2 px-4 border-b">41</td>
                          <td className=" uppercase py-2 px-4 border-b">30</td>
                          <td className=" uppercase py-2 px-4 border-b">25</td>
                          <td className=" uppercase py-2 px-4 border-b">100</td>
                          <td className=" uppercase py-2 px-4 border-b">76</td>
                        </tr>
                        <tr>
                          <td className=" uppercase py-2 px-4 border-b">
                            6620 - Essentials of Professional Communication
                            (BCA-101)
                          </td>
                          <td className=" uppercase py-2 px-4 border-b">70</td>
                          <td className=" uppercase py-2 px-4 border-b">41</td>
                          <td className=" uppercase py-2 px-4 border-b">30</td>
                          <td className=" uppercase py-2 px-4 border-b">25</td>
                          <td className=" uppercase py-2 px-4 border-b">100</td>
                          <td className=" uppercase py-2 px-4 border-b">76</td>
                        </tr>
                        
                        <tr>
                          <td className=" uppercase py-2 px-4 border-b">
                            6620 - Essentials of Professional Communication
                            (BCA-101)
                          </td>
                          <td className=" uppercase py-2 px-4 border-b">70</td>
                          <td className=" uppercase py-2 px-4 border-b">41</td>
                          <td className=" uppercase py-2 px-4 border-b">30</td>
                          <td className=" uppercase py-2 px-4 border-b">25</td>
                          <td className=" uppercase py-2 px-4 border-b">100</td>
                          <td className=" uppercase py-2 px-4 border-b">76</td>
                        </tr>
                        {/* Add more rows as needed */}
                      </tbody>
                    </table>
                  </div>

                  {/* Result */}
                  <div className=" uppercase text-center mt-4">
                    <p className=" uppercase font-bold">RESULT : PASSED</p>
                    <p className=" uppercase text-sm">PROMOTION : PROMOTED TO SEM II</p>
                  </div>

                  {/* Footer */}
                  <div className=" uppercase mt-4 text-center text-xs">
                    <p>
                      Note: University does not own for the errors or omissions,
                      if any, in this statement.
                    </p>
                    <p>
                      Correction, if any to be reported within 7 days of
                      publication of Result.
                    </p>
                    <p>Result Declared On: 01-07-2023</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </StudentLayout>
    </>
  );
}

export default Student_result;
