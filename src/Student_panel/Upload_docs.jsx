import React from "react";
import StudentLayout from "../layout/StudentLayout";
import { Alert, Button, Checkbox, Input } from "@material-tailwind/react";
import Heading from "./student_component/Heading";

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

function Upload_docs() {
  return (
    <>
      <StudentLayout>
        <div className="container-fluid mb-5 ">
          <div className="my-4 mx-3">
            <div>
              <Heading title="Upload your Documents" />
            </div>
            <div className="mb-4">
              <Alert
                icon={<Icon />}
                className="rounded-none md:mr-12 mr-0 border-l-4 border-[#c92e2e] bg-[#c92e2e]/10  md:font-medium text-[#c92e2e]"
              >
                You are making a request to the Institute officials to update
                your details. If unsuccessful 'contact Institute'.
              </Alert>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-[30px] gap-y-[30px] ">
              <div className="p-1">
                <Input variant="standard" required label="Full Name" />
              </div>
              <div className="p-1 col-span-2 md:col-span-1">
                <Input variant="standard" required label="Email" />
              </div>
              <div className="p-1 col-span-2">
                <Input
                  variant="standard"
                  required
                  label="Title of Document"
                  placeholder="(dd/mm/yyyy)"
                />
              </div>
              <div className="p-1 col-span-2">
                <Input
                  variant="standard"
                  required
                  label="Description of the Document"
                />
              </div>

              <div className="col-span-2 md:col-span-1">
                <div className="grid w-full  items-center gap-1.5">
                  <label className="text-sm text-gray-800 font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Document
                  </label>
                  <input
                    id="picture"
                    type="file"
                    className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm text-gray-400 file:border-0 file:bg-transparent file:text-gray-600 file:text-sm file:font-medium"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center mt-5">
              <div>
                <Checkbox
                  defaultChecked
                  label="I hereby declare that the foregoing particulars are correct and I agree that admission may be granted to me on the
            conditions and rules of the Institute and calender of the University or such modifications thereof as
            made by the authorities concerned from time to time. I understand that my admission may be cancelled and fee paid by me
            If any of the particulars given by me in this application are subsequently found to be wrong.
            I will not be allowed to appear in the examination in case my attendance stands below 75%.
            My name may be rusticated or expelled from the institute if I directly or indirectly take part in any unwanted activities like
            Ragging or strike in the Institute/University."
                />
              </div>
              <Button
                variant="gradient"
                className="normal-case font-normal text-md"
              >
                Make Update Request
              </Button>
            </div>
          </div>
        </div>
      </StudentLayout>
    </>
  );
}

export default Upload_docs;
