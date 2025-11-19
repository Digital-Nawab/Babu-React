import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Student_navbar from "../Student_panel/student_component/Student_navbar";
import Top_notices from "../Student_panel/student_component/Top_notices";
import { useNavigate } from "react-router-dom";

function StudentLayout({ children }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("panelToken");
  useEffect(() => {
    if (token == null) {
      navigate("/student_login");
    }
  }, [token]);

  return (
    <>
      <Navbar />
      <div className="md:grid md:grid-cols-12">
        <Student_navbar />
        <div className=" md:col-span-8">
          <div className="w-full h-full col-span-8">{children}</div>
        </div>
        <div className="md:col-span-2 hidden lg:block border-2 border-gray-200 h-full ">
          <Top_notices />
        </div>
      </div>
      <footer className="z-50 relative">
        <div className="footer wow fadeIn " data-wow-delay="0.1s">
          <div className="container py-5">
            <div className="row g-5">
              <div className="col-lg-5 col-md-6">
                <h1 className="text-white mb-4 w-full flex justify-center">
                  <a href="#" className="logo-foot-img">
                    <img
                      className="w-[100px]"
                      src="/assets/img/logo/lougo.png"
                      alt
                    />
                  </a>
                </h1>
                <p className="text-center">
                  Situated in a serene and expansive 100-acre campus, Babu Group
                  of Institutions was established in 2004 under the provisions
                  of Section 2(F) and 12(B) of the UGC Act.
                </p>
                <h4>
                  <a
                    href="auth/login.html"
                    target="_blank"
                    title="www.yuvasathi.in/auth/login"
                    className="text-white"
                  ></a>
                </h4>
              </div>
              <div className="col-lg-2 col-md-12">
                <h5 className="mb-4"> Quick Links </h5>
                <a className="btn btn-link" href="about-yuvasathi.html">
                  Home
                </a>
                <a
                  className="btn btn-link"
                  href="How-to-register-with-Yuva-Sathi.html"
                >
                  About
                </a>
                <a className="btn btn-link" href="faq.html">
                  About Director
                </a>
                <a
                  className="btn btn-link"
                  href="about-youth-welfare-and-prantiya-rakshak-dal.html"
                >
                  Academics
                </a>
                <a className="btn btn-link" href="contact-us.html">
                  Contact
                </a>
              </div>
              <div className="col-lg-2 col-md-12">
                <h5 className="mb-4">Policies </h5>
                <a href="press-release.html" className="btn btn-link">
                  Notifications
                </a>
                <a href="photoalbum-gallery.html" className="btn btn-link">
                  Image Gallery
                </a>
                <a className="btn btn-link" href="terms-of-conditions.html">
                  Privacy Policy
                </a>
                <a className="btn btn-link" href="disclaimer.html">
                  Disclaimer
                </a>
                <a className="btn btn-link" href="privacy-policy.html">
                  Terms & Conditions
                </a>
              </div>
              <div className="col-lg-3 col-md-12">
                <h5 className="mb-4">Contact Us</h5>

                <p>Phone no. : +91-7704001405</p>
                <p>Email : manager.babujsgp@gmal.com </p>
              </div>
            </div>
          </div>
          <div className="container copyright">
            <div className="row">
              <div className="col-md-12 text-center mb-3 mb-md-0">
                <div className="copyedby flex justify-center">
                  Copyright @ 2024 All Rights Reserved Babu Group Website
                  Designed with 🤍 by Digital Nawab
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default StudentLayout;