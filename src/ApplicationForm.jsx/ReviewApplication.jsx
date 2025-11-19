import  { useContext, useEffect } from "react";
import lightGallery from "lightgallery";
import "lightgallery/css/lightgallery.css";
import ApplicationLayout from "./ApplicationLayout";
import { useDispatch, useSelector } from "react-redux";
import { validationActions } from "../store/validationSlice";
import MyContext from "../context/MyContext";

function ReviewApplication() {
  const context = useContext(MyContext);
  const { apiFormData } = context;

  console.log(apiFormData);

  useEffect(() => {
    const gallery = document.getElementById("lightgallery");
    if (gallery) {
      lightGallery(gallery);
    }
  }, []);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(validationActions.setCurrent(2));
    dispatch(validationActions.setNext("/payment_page"));
    dispatch(validationActions.setPrev("/academic_info"));
  }, [dispatch]);

  const { basicData, academicInfo } = useSelector(
    (state) => state.applicationData.applicationFormData
  );

  const transformedData = {
    institution_id: academicInfo["Institute"] || "", // Assuming a fixed institution ID
    student_name: basicData["Student Name"] || "",
    gender: basicData["Gender"] || "",
    dob: basicData["Date of Birth"] || "",
    religion: basicData["Religion"] || "",
    nationality: basicData["Nationality"] || "",
    father_name: basicData["Father Name"] || "",
    mother_name: basicData["Mother Name"] || "",
    email: basicData["Email"] || "", // Add email if available
    mobile_num: basicData["Mobile Number"] || "",
    what_app_num: basicData["Whatsapp Number"] || "",
    guardians_contact: basicData["Guardian Contact Number"] || "",
    relation: basicData["Relation"] || "",
    guardian_name: basicData["Guardian Name"] || "",
    caste: basicData["Caste"] || "",
    adhar_number: basicData["Aadhar Number"] || "",
    profile_image: (basicData["Upload Your Picture"] || [])[0]?.src || "",
    signature: (basicData["Upload Signature"] || [])[0]?.src || "",
    added_by: basicData["Name"] || "",

    academic_year: 2024, // Static year for now
    course: 3, // Assuming Course ID (change as needed)
    subjects: academicInfo["Academic Subjects"]?.join(", ") || "",
    last_exam: "12th", // Modify based on actual last exam
    mark_obtain: academicInfo["Marks Obtained"] || "",
    last_percentage: academicInfo["Percentage"] || "",
    last_exam_marksheet:
      (academicInfo["Upload Last Exam Marksheet"] || [])[0]?.src || "",
    aadhar_front_image:
      (academicInfo["Upload Aadhar Front"] || [])[0]?.src || "",
    aadhar_back_image: (academicInfo["Upload Aadhar Back"] || [])[0]?.src || "",
    class_10th_marksheet:
      (academicInfo["Class X Marksheet"] || [])[0]?.src || "",
    class_12th_marksheet:
      (academicInfo["Class XII Marksheet"] || [])[0]?.src || "",
   
    pincode: basicData["Pincode"] || "",
    district: basicData["District"] || "",
    city: basicData["District"] || "", // Assuming city = district (modify if needed)
    state: "Uttar Pradesh", // Assuming static state
    permanent_address: basicData["Permamnent Address"] || "",
    local_address: basicData["Local Address"] || "",
    village: basicData["Village"] || "",
    post_office: basicData["Post Office"] || "",
    tehsil: basicData["Tehsil"] || "",
    block: basicData["Block"] || "",
    police_station: basicData["Police Station"] || "",
    entrance_exam_date:academicInfo["Entrance Exam Date"] || "",
    entrance_exam_name:academicInfo["Entrance Exam Name"] || "",
    entrance_exam_rank:academicInfo["Entrance Exam Rank"] || "",
    entrance_exam_roll_no:academicInfo["Entrance Exam Roll No"] || "",
  };

  // const transformedData = {
  //   college_id: academicInfo["Institute"] || 1, // Assuming institution_id maps to college_id; default to 1 if not provided
  //   student_name: basicData["Student Name"] || "",
  //   gender: basicData["Gender"]?.toLowerCase() || "", // Convert to lowercase to match example
  //   dob: basicData["Date of Birth"] || "",
  //   religion: basicData["Religion"] || "",
  //   nationality: basicData["Nationality"]?.toLowerCase() || "", // Convert to lowercase to match example
  //   father_name: basicData["Father Name"] || "",
  //   mother_name: basicData["Mother Name"] || "",
  //   email: basicData["Email"] || "",
  //   mobile_num: basicData["Mobile Number"] || "",
  //   what_app_num: basicData["Whatsapp Number"] || "",
  //   guardians_contact: basicData["Guardian Contact Number"] || "",
  //   relation: basicData["Relation"]?.toLowerCase() || "", // Convert to lowercase to match example
  //   guardian_name: basicData["Guardian Name"] || "",
  //   caste: basicData["Caste"] || "",
  //   adhar_number: basicData["Aadhar Number"] || "",
  //   profile_image: (basicData["Upload Your Picture"] || [])[0]?.src || "",
  //   signature: (basicData["Upload Signature"] || [])[0]?.src || "",
  //   added_by: basicData["Name"] || "",
  //   academic_year: 2024, // Static year as in original
  //   course_id: 3, // Assuming Course ID maps to course_id
  //   semester_id: 1, // Default value from example, as not provided in transformedData
  //   subjects: academicInfo["Academic Subjects"] || [], // Convert comma-separated string to array if exists
  //   last_exam: "12th", // Static as in original
  //   mark_obtain: parseInt(academicInfo["Marks Obtained"]) || 0, // Convert to number, default to 0 if missing
  //   last_percentage: parseFloat(academicInfo["Percentage"]) || 0, // Convert to number, default to 0 if missing
  //   last_exam_marksheet:
  //     (academicInfo["Upload Last Exam Marksheet"] || [])[0]?.src || "",
  //   aadhar_front_image:
  //     (academicInfo["Upload Aadhar Front"] || [])[0]?.src || "",
  //   aadhar_back_image: (academicInfo["Upload Aadhar Back"] || [])[0]?.src || "",
  //   class_10th_marksheet:
  //     (academicInfo["Class X Marksheet"] || [])[0]?.src || "",
  //   class_12th_marksheet:
  //     (academicInfo["Class XII Marksheet"] || [])[0]?.src || "",
  //   pincode: basicData["Pincode"] || "",
  //   district: basicData["District"] || "",
  //   city: basicData["District"] || "", // Assuming city = district as in original
  //   state: "Uttar Pradesh", // Static as in original
  //   permanent_address: basicData["Permamnent Address"] || "", // Note: typo "Permamnent" retained from original
  //   local_address: basicData["Local Address"] || "",
  //   village: basicData["Village"] || "",
  //   post_office: basicData["Post Office"] || "",
  //   tehsil: basicData["Tehsil"] || "",
  //   block: basicData["Block"] || "",
  //   police_station: basicData["Police Station"] || "",
  //   academic_fee: 15000, // Default from example, as not provided in transformedData
  //   admission_fee: 2000, // Default from example
  //   total_fee: 17000, // Default from example
  //   payed_amount: 10000, // Default from example
  //   payment_mode: "UPI", // Default from example
  //   payment_date: "2024-06-01", // Default from example
  // };

  console.log(transformedData);

  return (
    <ApplicationLayout>
      <div className="container mx-auto p-4">
        <h1 className="text-lg md:text-xl font-semibold text-darkBlue">
          Review Your Application Form
        </h1>
        <hr className="border-t my-2 border-gray-300" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 border p-4 rounded-lg shadow-md">
          <div className="col-span-1 lg:col-span-4">
            <h1 className="font-bold text-xl">Basic Information</h1>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Student Name:</label>
            <div>{transformedData.student_name || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Gender:</label>
            <div>{transformedData.gender || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Date of Birth:</label>
            <div>{transformedData.dob || "N/A"}</div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Date of Birth:</label>
            <div>{transformedData.email || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Religion:</label>
            <div>{transformedData.religion || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Nationality:</label>
            <div>{transformedData.nationality || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Father Name:</label>
            <div>{transformedData.father_name || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Mother Name:</label>
            <div>{transformedData.mother_name || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Mobile Number:</label>
            <div>{transformedData.mobile_num || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Guardian Contact Number:</label>
            <div>{transformedData.guardians_contact || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Caste:</label>
            <div>{transformedData.caste || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Aadhar Number:</label>
            <div>{transformedData.adhar_number || "N/A"}</div>
          </div>

          {/* Address Section */}
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Permanent Address:</label>
            <div>{transformedData.permanent_address || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Village:</label>
            <div>{transformedData.village || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Post Office:</label>
            <div>{transformedData.post_office || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">District:</label>
            <div>{transformedData.district || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Tehsil:</label>
            <div>{transformedData.tehsil || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Block:</label>
            <div>{transformedData.block || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Police Station:</label>
            <div>{transformedData.police_station || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Whatsapp Number:</label>
            <div>{transformedData.what_app_num || "N/A"}</div>
          </div>

          {/* Local Addresss */}
          <div className="col-span-1 lg:col-span-4 mt-4">
            <h1 className="font-bold text-xl">
              Local Guardian Address(If Any)
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Relation:</label>
            <div>{transformedData.relation || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Name:</label>
            <div>{transformedData.guardian_name || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Contact Number:</label>
            <div>{transformedData.guardians_contact || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Local Address:</label>
            <div>{transformedData.local_address || "N/A"}</div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Your Passport Size Image:</label>
            <div id="lightgallery">
              {transformedData.profile_image ? (
                <a href={transformedData.profile_image}>
                  <img
                    src={transformedData.profile_image}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Your Signature Image:</label>
            <div id="lightgallery">
              {transformedData.signature ? (
                <a href={transformedData.signature}>
                  <img
                    src={transformedData.signature}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
          {/* Academic Information */}
          <div className="col-span-1 lg:col-span-4 mt-4">
            <h1 className="font-bold text-xl">Academic information</h1>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Institute:</label>
            <div>{transformedData.institution_id || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Course:</label>
            <div>{transformedData.course || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Academic Subjects:</label>
            <div>{transformedData.subjects || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">
              Name of Institute last attended and examination Passes:
            </label>
            <div>{transformedData.last_exam || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Marks Obtained:</label>
            <div>{transformedData.mark_obtain || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Percentage:</label>
            <div>{transformedData.last_percentage || "N/A"}</div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Last Exam Particulars :</label>
            <div id="lightgallery">
              {transformedData.last_exam_marksheet ? (
                <a href={transformedData.last_exam_marksheet}>
                  <img
                    src={transformedData.last_exam_marksheet}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-4 mt-4">
            <h1 className="font-bold text-xl">Upload Documents</h1>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Aadhar Front Side Image:</label>
            <div id="lightgallery">
              {transformedData.aadhar_front_image ? (
                <a href={transformedData.aadhar_front_image}>
                  <img
                    src={transformedData.aadhar_front_image}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">Aadhar Back Side Image:</label>
            <div id="lightgallery">
              {transformedData.aadhar_back_image ? (
                <a href={transformedData.aadhar_back_image}>
                  <img
                    src={transformedData.aadhar_back_image}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">
              Your Class X Marksheet Image:
            </label>
            <div id="lightgallery">
              {transformedData.class_10th_marksheet ? (
                <a href={transformedData.class_10th_marksheet}>
                  <img
                    src={transformedData.class_10th_marksheet}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-2">
            <label className="font-semibold">
              Your Class XII Marksheet Image:
            </label>
            <div id="lightgallery">
              {transformedData.class_12th_marksheet ? (
                <a href={transformedData.class_12th_marksheet}>
                  <img
                    src={transformedData.class_12th_marksheet}
                    alt="Profile"
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                </a>
              ) : (
                <span>No Image Available</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </ApplicationLayout>
  );
}

export default ReviewApplication;
