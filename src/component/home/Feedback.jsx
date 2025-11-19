import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import SwiperNavBtn from "../SwiperNavBtn";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
function Feedback() {
  const [studentFeedback, setStudentFeedback] = useState([
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716463904testimonial-6.png",
      altText: "Fatima Bano's testimonial image",
      description: "Student at Agra University",
      name: "Fatima Bano",
      feedback:
        "The University portal is so easy to use and navigate, even for those who are not familiar with technology. The layout is clear and concise, and the language is simple and easy to understand and allow us to apply for government schemes with a single click.",
    },
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716463975testimonial-5.png",
      altText: "Mansi Shukla's testimonial image",
      description: "Student at Guru Nanak Girls Degree College",
      name: "Mansi Shukla",
      feedback:
        "With the world moving forward, I felt the need to develop a few skills that can help me in my career growth. Yuva Sathi Portal has more than 20 such skills for overall development. A nice innovative platform for youngsters.",
    },
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716464094testimonial-4.png",
      altText: "Alam's testimonial image",
      description: "Graduate from BBD University",
      name: "Alam",
      feedback:
        "I always wanted to start my own business but money was huge problem. Because of the platform, I came to know about Mukhyamantri Yuva Swarojgar Yojana through the portal and availed it. ",
    },
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716464551testimonial-3.png",
      altText: "Parul's testimonial image",
      description: "Farmer from Raebareli",
      name: "Parul",
      feedback:
        "Information is available everywhere but the challenging part is the authenticity. Yuva SathiFarm delivers authentic information and a diverse range of schemes to support youth. My business is running successfully and today I am able to offer employ.",
    },
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716464371testimonial-2.png",
      altText: "Vidhi Pathak's testimonial image",
      description: "Student from IT College",
      name: "Vidhi Pathak",
      feedback:
        "The platform is user-friendly and an easy registration process adds to it. From entering the mobile number for registration to getting relatable University. Schemes as per our interests - the concept is unique and to the point.",
    },
    {
      imgSrc:
        "admin-/assets/images/testimonial/thumbnail_images/1716464392testimonial-1.png",
      altText: "Shivi Awasthi's testimonial image",
      description: "Student at Kanpur University",
      name: "Shivi Awasthi",
      feedback:
        "The portal takes our interests into consideration while giving suggestions in the field of schemes or services offered by the college. The discussion forum has given us an opportunity to discuss our matters and queries easily.",
    },
  ]);

  console.log(studentFeedback);
  return (
    <div>
      <div>
        <section
          className="partners"
          style={{
            background:
              "linear-gradient(180deg, rgba(175,80,252,1) 0%, rgba(183,151,232,1) 55%, rgba(255,255,255,1) 100%)",
          }}
        >
          <div className="container-xxl">
            <div className="container">
              <div className="text-center mx-auto" style={{ maxWidth: 500 }}>
                <h2 className="display-7 mb-5">Our Student Say's</h2>
              </div>
              <div className="row g-5">
                <div className="col-12 wow fadeIn" data-wow-delay="0.5s">
                  <Swiper
                    speed={2000}
                    loop={true}
                    autoplay={{
                      delay: 2500,
                      disableOnInteraction: true,
                      pauseOnMouseEnter: true,
                    }}
                    // navigation={true}
                    modules={[Autoplay, Pagination, Navigation]}
                    className="mySwiper"
                    spaceBetween={0}
                    // centeredSlides={true}

                    breakpoints={{
                      320: {
                        slidesPerView: 1,
                        spaceBetween: 0,
                      },
                      768: {
                        slidesPerView: 1,
                        spaceBetween: 0,
                      },
                      1024: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                      },
                      1200: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                      },
                    }}
                    onSwiper={(swiper) => console.log(swiper)}
                  >
                    {studentFeedback.map((item, index) => {
                      return (
                        <SwiperSlide className=" pb-5" key={index}>
                          <div className="testimonial">
                            <h3 className="title">
                            {item?.name}
                             
                            </h3>
                            <p className="description">
                            {item?.feedback}
                            </p>
                          </div>

                          
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </section>
        ;
      </div>
    </div>
  );
}

export default Feedback;
