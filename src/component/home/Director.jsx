import React from "react";

function Director() {
  return (
    <div>
      <div className="container mt-5">
        <div className="row">
          
          <div className="bg-white py-8 px-6 my-4  rounded-lg ">
            <div className="grid md:grid-cols-8 shadow-lg py-4">
              {/* Director's Image */}
              <div className="col-span-8 md:col-span-2 p-4 overflow-hidden flex items-center ">
                <img
                  src="/assets/img/director.jpg"
                  alt="Dal Bahadur Singh"
                  className="w-full h-full object-cover border-3 border-black p-[3px]"
                />
              </div >
              
              <div className="col-span-6 px-8">
                <h2 className="text-2xl font-bold mb-4">Director's Message</h2>
                <div className="text-gray-800">
                  <p className="mb-4">
                    <strong>Dal Bahadur Singh</strong>
                    <br />
                    (Director and Founder)
                  </p>
                  <p className="mb-4 text-left">
                    This institution, part of the Babu group, is committed to
                    providing value-based education that embraces cultural
                    diversity, individuality, and intellectual growth. Under the
                    dynamic leadership of our dedicated principal and skilled
                    faculty, we continuously strive to achieve these goals
                    through innovative and modern educational methods, sports,
                    and cultural programs.
                  </p>
                  <p className="mb-4 text-left">
                    In recent years, our college has become one of the
                    district's premier higher education institutions, receiving
                    numerous awards and recognitions from the state and
                    university. As students, your goal is to gain knowledge, but
                    remember that success in life requires more than just
                    academic achievement. Success comes to those who strive for
                    it, and not to those who give up. Waiting for success is as
                    important as trying to achieve it.
                  </p>
                  <p className="text-left ">
                    I extend my best wishes to all of you for a successful
                    future. I hope that your time at our institution will equip
                    you with the skills and knowledge needed for a successful
                    career, providing ample opportunities for a prosperous
                    future.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Director;
