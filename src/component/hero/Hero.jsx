import React from "react";

function Hero() {
  return (
    <div className="">
      {/* Carousel Start */}
      <div className="p-0 mb-0 wow fadeIn" data-wow-delay="0.1s">
        <div
          id="header-carousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div
                className="carousel-caption"
                style={{
                  background: 'url("/assets/img/banners/education2.jpg") left center',
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
              >
                
              </div>
            </div>
            <div className="carousel-item">
              <div
                className="carousel-caption"
                style={{
                  background: 'url("/assets/img/banners/education1.jpg") left center',
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
              >
                
                
              </div>
            </div>
            <div className="carousel-item ">
              <div
                className="carousel-caption"
                style={{
                  background: 'url("/assets/img/banners/education3.jpg") bottom center',
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                }}
              >
                
              </div>
            </div>
            
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="prev"
          >
            <span
              className="fa fa-angle-left carousel-control-prev-icon"
              aria-hidden="true"
            />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="next"
          >
            <span
              className="fa fa-angle-right carousel-control-next-icon"
              aria-hidden="true"
            />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      {/* Carousel End */}
      <div className="container ">
        <div className="position-relative">
          <div className=" position-absolute maque-hero">
            <div className="row">
              <div className=" col-md-12 col-xs-12 col-lg-12">
                <div className="marquee-title">
                  <marquee
                    className="marquee-scroll wow fadeIn"
                    data-wow-delay="0.5s"
                    direction="left"
                    onmouseover="stop()"
                    onmouseout="start()"
                  >
                    Welcome to Babu Group of Institution – Empowering Education Across 17 Leading Institutions. Together, We Shape the Future with Excellence, Innovation, and Integrity. Join Us on Our Journey to Educational Success!
                  </marquee>
                </div>
              </div>

              <div className="col-md-12 col-xs-12 col-lg-12">
                <div className="facts-counter wow fadeIn" data-wow-delay="0.5s">
                  <ul>
                    <li>
                      <p>Total Students</p>
                      <h1 data-toggle="counter-up">883591</h1>
                    </li>
                    <li>
                      <p>Total Institutes </p>
                      <h1 data-toggle="counter-up">12</h1>
                    </li>
                    <li>
                      <p> Available Seats</p>
                      <h1 data-toggle="counter-up">15</h1>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
