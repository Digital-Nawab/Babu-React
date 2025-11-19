import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./home/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import About from "./pages/About";
import Notice from "./pages/Notice";
import Contact from "./pages/Contact";
import DirectorAbout from "./pages/DirectorAbout";
import PrincipalAbout from "./pages/PrincipalAbout";
import Gallery from "./pages/Gallery";
import AllInstitutes from "./pages/AllInstitutes";
import StudentPanel from "./Student_panel/StudentPanel";
import Update_Personal from "./Student_panel/Update_Personal";
import Update_address from "./Student_panel/Update_address";
import Student_notices from "./Student_panel/Student_notices";
import Student_fees from "./Student_panel/Student_fees";
import Upload_docs from "./Student_panel/Upload_docs";
import Student_result from "./Student_panel/Student_result";
import Admission from "./pages/Admission";
import AdmissionDetail from "./pages/AdmissionDetail";
import { Toaster } from "react-hot-toast";
import InstituteDetail from "./pages/InstituteDetail";
import BasicInfo from "./ApplicationForm.jsx/BasicInfo";
import Academic_Info from "./Student_panel/student_component/dashboard/Academic_Info";
import AcademicInfo from "./ApplicationForm.jsx/AcademicInfo";
import ApplicationLogin from "./ApplicationForm.jsx/ApplicationLogin";
import MyState from "./context/MyState";
import ReviewApplication from "./ApplicationForm.jsx/ReviewApplication";
import Thankyou from "./ApplicationForm.jsx/ThankYou";
import ThankSign from "./pages/ThankSign";
import PaymentPage from "./ApplicationForm.jsx/PaymentPage";
import StudentLogin from "./Student_panel/StudentLogin";
import OtpLogin from "./Student_panel/Otp_login";
import UpdatePassword from "./Student_panel/UpdatePassword";

function App() {
  return (
    <MyState>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-director" element={<DirectorAbout />} />
          <Route path="/about-principal" element={<PrincipalAbout />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/notice" element={<Notice />} />
          <Route path="/student_panel" element={<StudentPanel />} />
          <Route path="/update_personal_info" element={<Update_Personal />} />
          <Route path="/update_address" element={<Update_address />} />
          <Route path="/student_notice" element={<Student_notices />} />
          <Route path="/student_fees" element={<Student_fees />} />
          <Route path="/student_login" element={<StudentLogin />} />
          <Route path="/upload_docs" element={<Upload_docs />} />
          <Route path="/update_password" element={<UpdatePassword />} />
          <Route path="/student_result" element={<Student_result />} />
          <Route path="/Otp_login" element={<OtpLogin />} />
          <Route path="/institutes" element={<AllInstitutes />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/institute_detail" element={<InstituteDetail />} />
          <Route path="/admission_detail" element={<AdmissionDetail />} />
          <Route path="/basic_info" element={<BasicInfo />} />
          <Route path="/academic_info" element={<AcademicInfo />} />
          <Route path="/payment_page" element={<PaymentPage />} />
          <Route path="/application_login" element={<ApplicationLogin />} />
          <Route path="/review_application" element={<ReviewApplication />} />
          <Route path="/application/thankyou" element={<Thankyou />} />
          <Route path="/registration/thankyou" element={<ThankSign />} />
        </Routes>
        <Toaster position="top-center" />
      </BrowserRouter>
    </MyState>
  );
}

export default App;
