import React from "react";
import Layout from "../layout/Layout";
import { FaLaptopCode, FaBusinessTime, FaBullhorn } from "react-icons/fa";

function InstituteDetail() {
  
  const courses = [
    {
      title: "Computer Science",
      description:
        "A comprehensive program covering algorithms, data structures, and software engineering practices.",
      image:
        "https://htmldemo.net/glaxdu/glaxdu/assets/img/course/course-2.jpg",
      icon: <FaLaptopCode className="text-blue-600 text-3xl" />,
    },
    {
      title: "Business Management",
      description:
        "A dynamic curriculum designed to provide the skills needed to succeed in modern business environments.",
      image:
        "https://htmldemo.net/glaxdu/glaxdu/assets/img/course/course-2.jpg",
      icon: <FaBusinessTime className="text-green-600 text-3xl" />,
    },
    {
      title: "Digital Marketing",
      description:
        "Master the art of digital marketing, social media, SEO, and online branding strategies.",
      image:
        "https://htmldemo.net/glaxdu/glaxdu/assets/img/course/course-2.jpg",
      icon: <FaBullhorn className="text-red-600 text-3xl" />,
    },
  ];
  return (
    <Layout>
      <div className="font-sans text-gray-900">
        {/* Header Banner */}
        <section
          className="relative bg-cover bg-center "
          style={{ backgroundImage: "url('/path-to-your-banner-image.jpg')" }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative z-10 text-center text-white py-24">
            <h1 className="text-4xl font-bold">Welcome to XYZ Institute</h1>
            <p className="mt-4 text-xl">
              Empowering students with knowledge and skills
            </p>
          </div>
        </section>

        {/* About Section */}
        <div className="container mx-auto">
          <section className=" grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-5">
            <div className="text-start md:text-left">
              <div className="flex items-center gap-4">
                <div className="border-l-4 border-green-500 h-24"></div>
                <div className="ml-4">
                  <h2 className="text-5xl font-bold text-gray-800 mb-4">
                    About <span className="text-green-500">Us</span>
                  </h2>
                  <p className="text-green-600  mb-3">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Veritatis, mollitia in optio consectetur, laudantium sed
                    nam. Quod, facere expedita?
                  </p>
                </div>
              </div>
              <p className="text-gray-600  mb-3">
                XYZ Institute is committed to providing high-quality education
                that fosters growth and excellence. Our world-class faculty and
                comprehensive curriculum prepare students for the future. With a
                focus on practical learning, we equip students with the tools to
                succeed in their careers.
              </p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-2 hover:bg-blue-700 transition">
                Learn More
              </button>
            </div>
            <div className="">
              <img
                src="https://htmldemo.net/glaxdu/glaxdu/assets/img/banner/banner-1.jpg"
                alt=""
                className=""
              />
            </div>
          </section>
        </div>

        {/* About Section */}
        <section className=" bg-gray-100 py-12">
          <div className="container mx-auto px-4 ">
            <div className="text-left">
              <div className="flex items-center">
                <div className="border-l-4 border-green-500 h-24"></div>
                <div className="ml-4">
                  <h2 className="text-5xl font-bold text-gray-800 mb-4">
                    Our <span className="text-green-500">Courses</span>
                  </h2>
                  <p className="text-green-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Eius, quidem ex tempore itaque culpa!
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                {/* Course Image */}
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full max-h-64 object-cover"
                />

                <div className="p-6">
                  {/* Icon and Title */}
                  <div className="flex items-center space-x-3">
                    {course.icon}
                    <h3 className="text-2xl font-bold text-gray-800">
                      {course.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-gray-600">{course.description}</p>

                  {/* CTA Button */}
                  <button className="mt-4 py-2 px-6 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition  duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration Section */}
        <section className=" py-12">
          <div className="container mx-auto px-4 ">
            <div className="text-left">
              <div className="flex items-center">
                <div className="border-l-4 border-green-500 h-24"></div>
                <div className="ml-4">
                  <h2 className="text-5xl font-bold text-gray-800 mb-4">
                    Register <span className="text-green-500">Now</span>
                  </h2>
                  <p className="text-green-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Eius, quidem ex tempore itaque culpa!
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 container mx-auto px-4 max-w-6xl">
            <div className="bg-white shadow-md rounded-lg p-8">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                Get A Register Now
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="w-full">
                  <label
                    htmlFor="first-name"
                    className="block text-md font-semibold text-gray-700"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first-name"
                    name="firstName"
                    placeholder="Enter your first name"
                    className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="w-full">
                  <label
                    htmlFor="last-name"
                    className="block text-md font-semibold text-gray-700"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="last-name"
                    name="lastName"
                    placeholder="Enter your last name"
                    className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="w-full">
                  <label
                    htmlFor="phone"
                    className="block text-md font-semibold text-gray-700"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="w-full">
                  <label
                    htmlFor="email"
                    className="block text-md font-semibold text-gray-700"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="w-full md:col-span-2">
                  <label
                    htmlFor="course"
                    className="block text-md font-semibold text-gray-700"
                  >
                    Select Course
                  </label>
                  <select
                    id="course"
                    name="course"
                    className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="computer-science">Computer Science</option>
                    <option value="business-management">
                      Business Management
                    </option>
                    <option value="digital-marketing">Digital Marketing</option>
                  </select>
                </div>

                <div className="w-full md:col-span-2 flex justify-center">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300"
                  >
                    Register
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className=" py-12  bg-gray-100">
          <div className="container mx-auto px-4 ">
            <div className="text-left">
              <div className="flex items-center">
                <div className="border-l-4 border-green-500 h-24"></div>
                <div className="ml-4">
                  <h2 className="text-5xl font-bold text-gray-800 mb-4">
                    Contact <span className="text-green-500">Us</span>
                  </h2>
                  <p className="text-green-600">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Eius, quidem ex tempore itaque culpa!
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 container mx-auto px-4 max-w-8xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="mt-8 flex flex-col items-center space-y-4">
                  <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-md rounded">
                    <div>
                      <p className="font-semibold text-lg text-[#2f2f2f]">
                        Phone:
                      </p>
                      <p>+123 456 7890</p>
                    </div>
                  </div>
                  <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-md rounded">
                    <div>
                      <p className="font-semibold text-lg text-[#2f2f2f]">
                        Email:
                      </p>
                      <p>info@xyzinstitute.com</p>
                    </div>
                  </div>
                  <div className="flex w-[300px] bg-white p-4 gap-x-5 items-center shadow-md rounded">
                    <div>
                      <p className="font-semibold text-lg text-[#2f2f2f]">
                        Address:
                      </p>
                      <p>123 Education St, City, Country</p>
                    </div>
                  </div>
                </div>
                <div>
                  <iframe
                    className="w-full h-[40vh] md:h-[60vh] rounded-lg shadow-md"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30767295.116023116!2d60.9460276840177!3d19.72227226514473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1718692647704!5m2!1sen!2sin"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
          </div>
        </section>

        <footer className="py-8 bg-gray-800 text-white text-center mb-[200px]">
          <p>&copy; 2025 XYZ Institute. All rights reserved.</p>
        </footer>
      </div>
    </Layout>
    
  );
}

export default InstituteDetail;