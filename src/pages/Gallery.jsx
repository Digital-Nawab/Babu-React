import React, { useState } from "react";
import Layout from "../layout/Layout";

function Gallery() {
 
  const data = [
    { imageLink: "/assets/img/gallery/gallery12.jpg" },
    { imageLink: "/assets/img/gallery/gallery13.jpg" },
    { imageLink: "/assets/img/gallery/gallery14.jpg" },
    { imageLink: "/assets/img/gallery/gallery15.jpg" },
    { imageLink: "/assets/img/gallery/gallery16.jpg" },
    { imageLink: "/assets/img/gallery/gallery17.jpg" },
    { imageLink: "/assets/img/gallery/gallery18.jpg" },
    { imageLink: "/assets/img/gallery/gallery19.jpg" },
    { imageLink: "/assets/img/gallery/gallery20.jpg" },
    { imageLink: "/assets/img/gallery/gallery21.jpg" },
    { imageLink: "/assets/img/gallery/gallery22.jpg" },
    { imageLink: "/assets/img/gallery/gallery23.jpg" },
    { imageLink: "/assets/img/gallery/gallery24.jpg" },
    { imageLink: "/assets/img/gallery/gallery25.jpg" },
    { imageLink: "/assets/img/gallery/gallery26.jpg" },
    { imageLink: "/assets/img/gallery/gallery27.jpg" },
    { imageLink: "/assets/img/gallery/gallery28.jpg" },
    { imageLink: "/assets/img/gallery/gallery29.jpg" },
    { imageLink: "/assets/img/gallery/gallery30.jpg" },
    { imageLink: "/assets/img/gallery/gallery31.jpg" },
    { imageLink: "/assets/img/gallery/gallery32.jpg" },
    { imageLink: "/assets/img/gallery/gallery33.jpg" },
    { imageLink: "/assets/img/gallery/gallery35.jpg" },
    { imageLink: "/assets/img/gallery/gallery36.jpg" },
    { imageLink: "/assets/img/gallery/gallery37.jpg" },
    { imageLink: "/assets/img/gallery/gallery38.jpg" },
    { imageLink: "/assets/img/gallery/gallery39.jpg" },
    { imageLink: "/assets/img/gallery/gallery40.jpg" },
    { imageLink: "/assets/img/gallery/gallery41.jpg" },
    { imageLink: "/assets/img/gallery/gallery43.jpg" },
    { imageLink: "/assets/img/gallery/gallery44.jpg" },
    { imageLink: "/assets/img/gallery/gallery45.jpg" },
    { imageLink: "/assets/img/gallery/gallery46.jpg" },
    { imageLink: "/assets/img/gallery/gallery47.jpg" },
  ];
  return (
    <Layout>
      <div className="mb-[200px]">
        <section
          className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
          style={{
            backgroundImage: 'url("/assets/img/banners/gallery.jpg")',
          }}
        ></section>
        <div className="container">
          <div className="m-5 flex justify-center">
            <h2 className="text-4xl font-bold">College Gallery</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 overflow-visible">
            {data.map(({ imageLink }, index) => (
              <div key={index} className="overflow-hidden rounded-lg">
                <img
                  src={imageLink}
                  className="h-40 w-full hover:scale-[1.15] max-w-full rounded-lg object-cover object-center  transition-all "
                  alt="gallery-photo"
                />
                <i className="fa fa-search-plus" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
export default Gallery;
