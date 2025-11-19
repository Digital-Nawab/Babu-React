import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  function login(e) {
    e.preventDefault();

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `https://babugroup.digitalnawab.com/api/auth/login`,
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        email: email,
        password: password,
      },
      // data:{
      //   email:"shivamoffice23@gmail.com",
      //   password:"1234564444"
      // },
      auth: {
        username: "web-babugroup",
        password: "YmFidWdyb3VwQDIwMjQ=",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log("login", response);
        sessionStorage.setItem("user_token", response?.data?._token);
        if (
          window.sessionStorage.getItem("user_token") &&
          response?.data?.code == 200
        ) {
          toast.success("Login Successfull");
          setTimeout(() => {
            navigate("/student_panel");
          }, 1000);
        } else if (response?.data?.code == 319) {
          toast.error(response?.data?.message);
        }
        // setAcademicFee(response.data?.academic_fee);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.message);
      });
  }

  return (
    <Layout>
      <div className="registration-inner-page-bg">
        <section className="about-registration">
          <div className="container">
            <div className="row">
              <div className="col-md-6 col-12 p-5 mt-5">
                <div className="login-reg-form-grid">
                  {/* <h5>STEP 1 of 8 </h5> */}
                  <h2></h2>
                  <h4 className="mb-3">Login</h4>

                  <div className="mr-3">
                    <form onSubmit={login}>
                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control"
                          name="mobile"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onkeypress="phoneno()"
                          
                          id="phone"
                          placeholder="Email "
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="password"
                          name="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="form-control"
                          placeholder="Password"
                        />
                      </div>
                      <div className="mb-4">
                        <button type="submit" className="btn-loin">
                          <i className="fa fa-sign-in" /> Login
                        </button>
                        <NavLink
                          to="/signup"
                          className="btn-loin-reg ms-[10px]"
                        >
                          <i className="fa fa-user" /> Register
                        </NavLink>
                      </div>
                      <div className="mb-3">
                        <div className="mb-4 col-md-4 col-12 p-0"></div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12">
                <div className="RegistrationStep1-img">
                  <img
                    src="/assets/img/RegistrationStep1.png"
                    alt
                    className="animated pulse infinite"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default Login;
