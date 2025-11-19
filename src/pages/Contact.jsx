import React, { useEffect, useState } from "react";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import Layout from "../layout/Layout";

function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const getFormData = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }
  return (
    <Layout>
      <div className="">
          <section
            className="bg-inner-header p-0 about-banner h-[40vh] md:h-[55vh]"
            style={{
              backgroundImage: 'url("/assets/img/banners/contact.jpg")',
            }}
          ></section>
        </div>

      <section className="relative w-full mt-[50px] pt-4">
        <div className="mx-auto w-full max-w-7xl px-8">
          <div className="grid grid-cols-5 shadow-none md:gap-y-5 gap-y-10">
            <div className="md:col-span-2 col-span-5 w-full">
              <div className="flex flex-col gap-y-9 justify-center items-center">
                <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center  shadow-lg rounded">
                  <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#0c1d7659]">
                    <IoCall fill="#0c1d76" className="text-xl" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-lg text-[#2f2f2f]">
                      Phone Number
                    </h1>
                    <h2>+91 7704001444</h2>
                  </div>
                </div>
                <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-lg rounded">
                  <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#0c1d7659]">
                    <MdEmail fill="#0c1d76" className="text-xl" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-lg text-[#2f2f2f]">
                      Email Address
                    </h1>
                    <h2> manager.babujsgp@.. </h2>
                  </div>
                </div>
                <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-lg rounded">
                  <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#0c1d7659]">
                    <FaWhatsapp fill="#0c1d76" className="text-xl" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-lg text-[#2f2f2f]">
                      Whatsapp No.
                    </h1>
                    <h2>+91 7704001405</h2>
                  </div>
                </div>
                <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-lg rounded">
                  <div className="w-[45px] h-[45px] flex justify-center items-center rounded-[50%] bg-[#0c1d7659]">
                    <FaLocationDot fill="#0c1d76" className="text-xl" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-lg text-[#2f2f2f]">
                      Location
                    </h1>
                    <h2>123 Business Venue</h2>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:col-span-3  col-span-5">
              <div className="flex justify-start">
                <div className="shadow-xl p-6 bg-white  rounded-sm w-full md:w-[600px] h-full">
                  <h2 className="text-2xl font-semibold mb-1">Have any Questions?</h2>
                  <p className="mb-4 text-gray-600 text-sm">
                    There are alteration in some many variations of passages of
                    lorem Ipsum available suffer alteration in some form by
                    injected.
                  </p>
                  <form className="grid grid-cols-1  shadow-none gap-3 w-full" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 w-full shadow-none md:grid-cols-2 gap-3">
                      <input
                      onChange={getFormData}
                        type="text"
                        value={formData.name}
                        name="name"
                        placeholder="Your name"
                        className=" border-gray-300 border-[1px] text-gray-900  rounded-sm p-2 mb-3  focus:outline-none focus:ring-1 focus:ring-orange-900 transition ease-in-out duration-150"
                      />
                      <input
                      onChange={getFormData}
                        name="email"
                        value={formData.email}
                        type="email"
                        placeholder="Email address"
                        className=" text-gray-900 border-gray-300 border-[1px] rounded-sm p-2 mb-3  focus:outline-none focus:ring-1 focus:ring-orange-900 transition ease-in-out duration-150"
                      />
                    </div>
                    <div className="w-full shadow-none grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                      onChange={getFormData}
                        value={formData.phone}
                        name="phone"
                        type="text"
                        placeholder="Phone number"
                        className=" text-gray-900 border-[1px] border-gray-300 rounded-sm p-2 mb-3  focus:outline-none focus:ring-1 focus:ring-orange-900 transition ease-in-out duration-150"
                      />
                      <input
                      onChange={getFormData}
                        name="subject"
                        value={formData.subject}
                        type="text"
                        placeholder="Subject"
                        className=" text-gray-900 border-[1px] border-gray-300 rounded-sm p-2 mb-3  focus:outline-none focus:ring-1 focus:ring-orange-900 transition ease-in-out duration-150"
                      />
                    </div>
                    <textarea
                      onChange={getFormData}
                      name="message"
                      value={formData.message}
                      placeholder="Messege"
                      className=" text-gray-900 border-[1px] border-gray-300 rounded-sm p-2 mb-3  focus:outline-none focus:ring-1 focus:ring-orange-900 transition ease-in-out duration-150 h-28 resize-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#0c1d76] text-white p-2 rounded-sm hover:bg-[#1632c7]"
                    >
                      Send Messege
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-[100px] py-10  ">
        <div className="flex justify-center items-center flex-col mb-12">
          <h1
            className="text-3xl md:text-5xl font-semibold  md:pl-12 mb-2"
            style={{
              color: "#34353a",
            }}
          >
            Find Us on Google Maps
          </h1>
          <p className="text-gray-700 md:w-[60%] text-center">
            Our thrust and orientation is focused at realizing value for our
            clients and their brands by bringing brand alive in the
            experiential space.
          </p>
        </div>
        <div className="w-full ">
          <iframe
            className="w-full h-[40vh] md:h-[60vh]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30767295.116023116!2d60.9460276840177!3d19.72227226514473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1718692647704!5m2!1sen!2sin"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
