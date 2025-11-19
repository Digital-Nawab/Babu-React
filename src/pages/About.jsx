import React from "react";
import Layout from "../layout/Layout";

function About() {
  return (
    <Layout>
      <div className="">
        <section
          className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
          style={{
            backgroundImage: 'url("/assets/img/banners/about2.jpg")',
          }}
        ></section>
      </div>

      <div className="about-page container inner-page-scheme">
        <section className>
          <div className="container">
            <div className="row">
              <div className="col-lg-12 col-md-12">
                <div className="text-left mx-auto mb-3 mt-0">
                  <h4 className="font-bold text-xl">Welcome to Babu Group of Institutions</h4>
                  <p className="mt-2 text-[16px]">
                  Situated in a serene and expansive 100-acre campus, Babu Group of Institutions was established in 2004 under the provisions of Section 2(F) and 12(B) of the UGC Act. The college is a premier institution in the district, known for its comprehensive academic offerings and commitment to providing quality education.
                  </p>
                  <p className="mt-2 text-[16px]">
                  College is conveniently located approximately 70 km south of Kanpur, 52 km northwest of Rae Bareli, and 80 km south of Lucknow. The campus is well-connected by road and rail, making it easily accessible from nearby towns and cities.
                  </p>
                  <p className="mb-4 mt-2 text-[16px]">
                  Our campus is designed to provide a holistic educational experience. We offer various facilities including a gymnasium, sports grounds, computer labs, and an auditorium. Additionally, the campus hosts a number of extracurricular activities, promoting physical and mental well-being.
                  </p>
                </div>
              </div>
            </div>
            <div className="row g-4 justify-content-center mb-4 mt-2">
              <div className="col-lg-6 col-md-6 col-12">
                <div className="service-item h-100">
                  <div className="align-items-center mb-2">
                    <div className="service-icon mb-4">
                      <img
                        className="img-fluid"
                        src="/assets/img/Vision.png"
                        alt
                      />
                    </div>
                    <h5 className="mb-0 text-lg font-semibold">Our Mission </h5>
                  </div>
                  <p className="text-[16px] ">
                  College  is committed to providing quality education that nurtures intellectual and personal growth, fostering a culture of inclusivity and excellence.
                  </p>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 col-12">
                <div className="service-item h-100">
                  <div className="align-items-center mb-2">
                    <div className="service-icon mb-4">
                      <img
                        className="img-fluid"
                        src="/assets/img/Mission.png"
                        alt
                      />
                    </div>
                    <h5 className="mb-0 text-lg font-semibold">Academic Excellence </h5>
                  </div>
                  <p className="text-[16px]">
                  With 36 departments across 10 disciplines, College offers a diverse range of undergraduate and postgraduate programs designed to equip students with the necessary skills and knowledge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default About;
