import React, { useContext, useEffect } from "react";
import ApplicationLayout from "./ApplicationLayout";
import Input from "../utils/Input";
import Select from "../utils/Select";
import { Button, Checkbox } from "@material-tailwind/react";
import FileInput from "../utils/Fileinput";
import MyContext from "../context/MyContext";
import { useDispatch } from "react-redux";
import { validationActions } from "../store/validationSlice";

function AcademicInfo() {
  const { institutionList, acedim_course, courseSub } = useContext(MyContext);
  const institutionNames = institutionList?.map((item) => item.college_name);
  const formattedInstitute = institutionList?.map((item) => ({
    item: item.college_name,
    value: item.id,
  }));
  const formattedCourse = acedim_course?.map((item) => ({
    item: item.course_name,
    value: item.id,
  }));

  const formattedSubject = courseSub?.map((item) => ({
    item: item.name,
    value: item.id,
  }));

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(validationActions.setCurrent(1));
    dispatch(validationActions.setNext("/review_application"));
    dispatch(validationActions.setPrev("/academic_info"));
  }, [dispatch]);

  console.log(courseSub);

  return (
    <ApplicationLayout>
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
          Academic Information
        </h1>
        <hr className="border-t my-2 border-gray-300" />
        <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
          <Select
            id="academicInfo"
            className=""
            label="Institute"
            options={formattedInstitute}
          />
          <Select
            id="academicInfo"
            className=""
            label="Course"
            options={formattedCourse}
          />
          <Select
            id="academicInfo"
            className=""
            label="Academic Subjects"
            options={formattedSubject}
            multiSelect={true}
          />
        </div>

        <div className="mt-5">
          <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
            Last Exam Information
          </h1>
          <hr className="border-t my-2 border-gray-300" />
          <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
            <Input
              id="academicInfo"
              className="col-span-3"
              input={{
                type: "text",
                name: "last_exam",
                placeholder:
                  "Name of Institution last attended and Examination Passes",
              }}
              label="Name of Institution last attended and Examination Passes"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />

            <Input
              id="academicInfo"
              className=""
              input={{
                type: "text",
                name: "mark_obt",
                placeholder: "Marks Obtained",
              }}
              label="Marks Obtained"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="academicInfo"
              className="col-span-2"
              input={{
                type: "text",
                name: "percentage",
                placeholder: "Precentage %",
              }}
              label="Percentage"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />

            <FileInput
              id="academicInfo"
              label="Upload Last Exam Marksheet"
              title="Particulars of Qualification"
              text="Marksheet Of Last Attended Exam"
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*" }}
              className="col-span-3"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
          </div>
        </div>

        <div className="mt-5">
          <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
            Entrance Exam Information (If Any)
          </h1>
          <hr className="border-t my-2 border-gray-300" />
          <div className="grid lg:grid-cols-3 gap-y-5 gap-x-8">
            <Input
              id="academicInfo"
              className="col-span-3"
              input={{
                type: "text",
                name: "entrance_exam_name",
                placeholder:
                  "Entrance Exam Name",
              }}
              label="Entrance Exam Name"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />

            <Input
              id="academicInfo"
              className=""
              input={{
                type: "text",
                name: "entrance_exam_roll_no",
                placeholder: "Entrance Exam Roll No",
              }}
              label="Entrance Exam Roll No"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="academicInfo"
              className="col-span-1"
              input={{
                type: "text",
                name: "entrance_exam_rank",
                placeholder: "Entrance Exam Rank",
              }}
              label="Entrance Exam Rank"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
            <Input
              id="academicInfo"
              className="col-span-1"
              input={{
                type: "date",
                name: "entrance_exam_date",
                placeholder: "Entrance Exam Date",
              }}
              label="Entrance Exam Date"
              validation={(value) => {
                return value.trim().length !== 0;
              }}
              errMsg="This field is required!"
            />
          </div>
        </div>

        <div className="mt-5">
          <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
            Upload Documents
          </h1>
          <hr className="border-t my-2 border-gray-300" />

          <div className="grid lg:grid-cols-2 gap-y-5 gap-x-8">
            <FileInput
              id="academicInfo"
              label="Upload Aadhar Front"
              title="Your Aadhar Card Image Front Side"
              text="Clear Image of aadhar card front side "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*", multiple: true }}
              className="col-span-1"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
            <FileInput
              id="academicInfo"
              label="Upload Aadhar Back"
              title="Your Aadhar Card Image Back Side"
              text="Clear Image of aadhar card back side "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*", multiple: true }}
              className="col-span-1"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
            <FileInput
              id="academicInfo"
              label="Class X Marksheet"
              title="Mark Sheet of Class X "
              text="Class Xth Marksheet clear Image "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*" }}
              className="col-span-2"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
            <FileInput
              id="academicInfo"
              label="Class XII Marksheet"
              title="Class XII Marksheet"
              text="Class XIIth Marksheet clear Image "
              // src={require("../..//assets/photo-camera.png")}
              input={{ type: "file", accept: "image/*" }}
              className="col-span-3"
              count={1}
              cntEr="You can upload max to 1 photos!"
            />
          </div>
        </div>
        <div className="mt-5">
          <hr className="border-t my-2 border-gray-300" />
        </div>
      </div>
    </ApplicationLayout>
  );
}

export default AcademicInfo;
