import React from "react";

function Footer() {
  return (
    <>
      {/* Toll free */}
      <div className="container position-relative">
        <div className="support-section md:p-[20px] md:px-[25px] px-[18px]">
          <div className="row g-0 mx-lg-0">
            <div className="col-lg-8 wow fadeIn" data-wow-delay="0.1s">
              <div className="h-100 px-4 ps-lg-0">
                <h3 className="text-black mb-3 text-[15px] md:text-[22px]">
                  We are always available for your support! <br /> Contact us
                  for any Query...
                </h3>

                <a
                  href="tel:+91-9005604448"
                  target="_blank"
                  className="align-self-start btn-tollfree py-3 px-5"
                >
                  Toll-Free No. :<span>+91-7704001444</span>
                </a>
              </div>
            </div>
            <div className="col-lg-4 text-end wow fadeIn" data-wow-delay="0.1s">
              <img
                src="/assets/img/call.png"
                alt
                className="img-fluid animated pulse infinite"
              />
            </div>
          </div>
        </div>
      </div>
      {/* Toll free */}

      <div className="footer wow fadeIn mt-5" data-wow-delay="0.1s">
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
                of Institutions was established in 2004 under the provisions of
                Section 2(F) and 12(B) of the UGC Act.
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
              <p>RAJA RAO RAM BUX SINGH SHIKHSA PRASAR SAMITI</p>
              <p>Phone no. : +91-7704001405</p>
              <p>Email : manager.babujsgp@gmal.com </p>
              <p>REGSITERED ADDRESS:- C-88 Indira Nagar Raebareli</p>
              <p>OFFICE ADDRESS:- 22/204 Nehru Nagar Raebareli</p>
            </div>
          </div>
        </div>
        <div className="container copyright">
          <div className="row">
            <div className="col-md-12 text-center mb-3 mb-md-0">
              <div className="copyedby flex justify-center">
                Copyright @ 2024 All Rights Reserved Babu Group Website Designed
                with 🤍 by Digital Nawab
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
