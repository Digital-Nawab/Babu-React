import React, {  useEffect, useRef, useState }  from 'react';
import Layout from '../layout/Layout';
import { NavLink } from 'react-router-dom';

  const Admission = () => {
    const boxRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);
  

    const autoScroll = () => {
      if (boxRef.current) {
        boxRef.current.scrollTop += 1;
  
        if (boxRef.current.scrollTop >= boxRef.current.scrollHeight - boxRef.current.clientHeight) {
          boxRef.current.scrollTop = 0;
        }
      }
    };
  
    const togglePause = () => {
      
      setIsPaused((prevState) => !prevState);
    };

    
  
 
    useEffect(() => {
      let interval;
      if (!isPaused) {
        // Set interval for auto-scrolling when not paused
        interval = setInterval(autoScroll, 50); 
      }

      
  
      return () => clearInterval(interval);
    }, [isPaused]);
  
   
    const content = [
      {
        date: '19/09/2021',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
      {
        date: '19/09/2022',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
      {
        date: '19/09/2023',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
      {
        date: '19/09/2024',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
      {
        date: '19/09/2025',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
      {
        date: '19/09/2026',
        description: 'Regarding Co-Curricular of B.Sc (NEP) Semester-I Session 2024-2025',
        size: '255 KB',
        language: 'Hindi',
        link: '/admission_detail'
      },
    ];
   
  return (
    <Layout id="contact" className="contact">
      <div className="container mb-[180px]">
        <br />
        <br />
        <div className="section-title">
          <div className="row mb-3" style={{ marginTop: "-15px" }}>
            <div className="col-md-3">
              <a href="" target="_blank" className="btn btn-danger col-md-12" rel="noopener noreferrer">
               (Student Portal)
              </a>
            </div>
            <div className="col-md-3">
              <a href="" target="_blank" className="btn btn-primary col-md-12" rel="noopener noreferrer">
                ABC Registration
              </a>
            </div>
            <div className="col-md-3">
              <a href="" target="_blank" className="btn btn-warning col-md-12" rel="noopener noreferrer">
                Prospectus
              </a>
            </div>
            <div className="col-md-3">
              <a href="" target="_blank" className="btn btn-secondary col-md-12" rel="noopener noreferrer">
                Admission Helpline
              </a>
            </div>
          </div>
        </div>
        <center>
          <h5
            style={{
              fontSize: 18,
              marginTop: "-1.8rem",
              color: "#ffffff",
              border: "5px solid #002C7A",
              paddingLeft: 5,
              fontWeight: "bold"
            }}
            id="blinkDiv"
            className="blinking-effect">
            Note:- The last date for Student Portal registration and admission
            to a college is 25th September 2024, or until further notice by Babu Group of Institutions.
          </h5>
        </center>
        <div className="row mt-3">
          <div className="col-lg-6 col-md-6">
            <div
              className="box-a overflow-x-hidden "
              ref={boxRef}
              style={{
                
                maxHeight: '500px',
                border: '1px solid #ccc',
                padding: '10px',
                position: 'relative',
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Loop through the content and display it */}
              {[...content, ...content , ...content, ...content , ...content, ...content].map((item, index) => {
                console.log(item)
                return(
                <div key={index} className="box-b">
                  <h5 style={{ color: '#FFC107' }}> Date Uploaded: {item.date}</h5>
                  <p>
                    <NavLink to={item.link} target="_blank" rel="noopener noreferrer">
                      {item.description}
                    </NavLink>
                    <br />
                    Size: {item.size} | Language: {item.language}
                  </p>
                  {index < content.length - 1 && <hr />}
                  <hr />
                </div>
              )})}
            </div>
            {/* <div className="col-lg-6 col-md-6">
              <button className="view-btn">View All News</button>
              <button className="view-btn" onClick={togglePause}>
                {isPaused ? 'Resume' : 'Pause'}
              </button>
            </div> */}
          </div>

          <div className="col-lg-6 col-md-6 aos-init aos-animate" data-aos="fade-up" data-aos-delay={100}>
            <iframe
              src="/assets/img/register/admi.pdf"
              title="Iframe Example"
              style={{ width: "100%", height: 620 }}
            />
          </div>
        </div>
      </div>
      <style>
        {`
          @keyframes blink {
            0%, 100% { background-color: #ff0000; }
            50% { background-color: #999B00; }
          }

          .blinking-effect {
            animation: blink 2s linear infinite;
          }
         
        `}
        {`
          /* Custom scrollbar */
          .box-a::-webkit-scrollbar {
            width: 8px;
          }

          .box-a::-webkit-scrollbar-track {
            background: #f1f1f1; 
          }

          .box-a::-webkit-scrollbar-thumb {
            background: #888; 
            border-radius: 10px;
          }

          .box-a::-webkit-scrollbar-thumb:hover {
            background: #555; 
          }

          /* Smooth scrolling behavior */
          .box-a {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </Layout>
  );
};

export default Admission;
