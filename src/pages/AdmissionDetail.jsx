import React from "react";
import Layout from "../layout/Layout";

function AdmissionDetail() {
  return (
    <Layout>
      <section id="services" className="services h-full mb-[200px]">
        <div className="container">
          <div
            className="section-title aos-init aos-animate"
            data-aos="fade-up"
          >
            <h2>
              <u> First Year (Semester-I/II) Admission</u>
            </h2>
            <h2>
              <u>Steps</u>
            </h2>
            <p style={{ color: "blue" }}>
              The Following steps are given for students application
            </p>
          </div>
          <div className="row">
            <div className="col-md-6 col-lg-4 d-flex mb-lg-3 ">
              <div
                className="icon-box aos-init aos-animate"
                data-aos="fade-up"
                data-aos-delay={100}
              >
                <div className="icon">
                  <i className="bx bx-file" />
                </div>
                <h4 className="title">
                  <a href="/signup">STEP-1 Online Registration</a>
                </h4>
                <p className="description" style={{ textAlign: "justify" }}>
                  {" "}
                  Registration करने के लिए कृपया नीचे दिए गए Submit बटन पर क्लिक
                  करें ।<br />
                  <br /> Registration की फीस (Rs. 300/-) का भुगतान डेबिट कार्ड,
                  क्रेडिट कार्ड, नेट बैंकिंग अथवा UPI QR Code के माध्यम से किया
                  जा सकता है।
                </p>
                <br />
                <a href="/signup" className="btn btn-danger">
                  Submit
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 d-flex mb-lg-3">
              <div
                className="icon-box aos-init aos-animate"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                <div className="icon">
                  <i className="bx bx-file" />
                </div>
                <h4 className="title">
                  <a href="/login">STEP-2 Admission Form</a>
                </h4>
                <p className="description" style={{ textAlign: "justify" }}>
                  {" "}
                  Registration करने के बाद ही आप Step-2 Admission form भरने के
                  लिए नीचे दिये गये Submit बटन पर क्लिक करे
                  <br /> <br /> आवेदन फार्म को तीन से चार मिनट के भीतर भर लें।
                  आवेदन भरने के लिए केवल गूगल क्रोम ब्राउज़र ही इस्तेमाल करने की
                  सलाह दी जाती है ।
                </p>
                <br />
                <a href="/login" className="btn btn-danger">
                  Submit
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 d-flex mb-lg-3">
              <div
                className="icon-box aos-init aos-animate"
                data-aos="fade-up"
                data-aos-delay={300}
              >
                <div className="icon">
                  <i className="bx bx-file" />
                </div>
                <h4 className="title">
                  <a href="/login">STEP-3 Online Admission Fee Payment</a>
                </h4>
                <p className="description" style={{ textAlign: "justify" }}>
                  UG पाठ्यक्रम B.A./B.Sc./B.Com अथवा PG पाठ्यक्रम M.A/M.Sc/M.Com
                  के लिए आवेदन करने वाले आवेदक Step-2 एडमिशन फ़ार्म भरने के बाद
                  सीटों की उपलब्धता तक पात्रता मापदण्ड के अनुसार सीधे प्रवेश के
                  पात्र हैं | <br />
                  <br /> एडमिशन फीस जमा करने के लिए नीचे दिये गये Submit बटन पर
                  क्लिक करे ।
                </p>
                <a href="/login" className="btn btn-danger">
                  Submit to Pay Admission Fees
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-6 d-flex mt-lg-4 mb-lg-3">
              <div
                className="icon-box aos-init aos-animate"
                data-aos="fade-up"
                data-aos-delay={400}
              >
                <div className="icon">
                  <i className="bx bx-world" />
                </div>
                <h4 className="title">
                  <a href="">REPRINT REGISTRATION FORM</a>
                </h4>
                <p className="description">
                  Please click on submit button and fill mobile number along
                  with course.
                </p>
                <br />
                <p>
                  <a href="/login" className="btn btn-danger">
                    Submit
                  </a>
                </p>
              </div>
            </div>
            <div className="col-md-6 col-lg-6 d-flex  mt-lg-4 mb-lg-3">
              <div
                className="icon-box aos-init aos-animate"
                data-aos="fade-up"
                data-aos-delay={400}
              >
                <div className="icon">
                  <i className="bx bx-file" />
                </div>
                <h4 className="title">
                  <a href="">REPRINT ADMISSION FORM</a>
                </h4>
                <p className="description">
                  {" "}
                  Please click on submit button and fill mobile number along
                  with course.{" "}
                </p>
                <br />
                <p>
                  <a
                    href="/login"
                    title="This will be start soon"
                    className="btn btn-danger"
                  >
                    Submit
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default AdmissionDetail;
