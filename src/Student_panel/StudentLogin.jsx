import React, { useContext, useState } from "react";
import Layout from "../layout/Layout";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import MyContext from "../context/MyContext";

function StudentLogin() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const context = useContext(MyContext);
  const { panelData, setPanelData } = context;

  const handleLogin = (e) => {
    e.preventDefault();
    const id = toast.loading("Signing In ...");
    // Dummy authentication logic, replace with API call
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/auth/panel-login",
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        login_id: identifier,
        password: password,
      },
      auth: {
        username: "web-babugroup",
        password: "YmFidWdyb3VwQDIwMjQ=",
      },
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
        localStorage.setItem(
          "panelData",
          JSON.stringify(response.data)
        );
        localStorage.setItem("panelToken", response.data.token);
        setPanelData(response.data.student);
        setTimeout(() => {
          toast.success(response.data.message, { id });
          navigate('/student_panel')
        }, 1000);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error?.response.data.message, { id });
      });
  };

  return (
    <Layout>
      <div className="container mx-auto pt-5 pb-[200px]">
        <div className="flex flex-col items-center justify-center px-4 p-4 ">
          <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md text-center ">
            <h1 className="text-3xl font-bold mb-4 text-blue-600">
              Student Login
            </h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Enter Email, Phone Number or Student ID"
                  className="w-full p-2 border rounded-md"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full p-2 border rounded-md"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full mt-2 rounded-md py-2 px-4 text-sm bg-blue-600 hover:bg-blue-700 text-white"
              >
                Login
              </button>
            </form>
            <button
              onClick={() => navigate("/Otp_login")}
              className="w-full mt-4 rounded-md py-2 px-4 text-sm bg-gray-600 hover:bg-gray-700 text-white"
            >
              Login with OTP
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default StudentLogin;
