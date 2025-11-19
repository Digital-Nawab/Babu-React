import React, { useContext, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import Layout from "../layout/Layout";
import MyContext from "../context/MyContext";
import toast from "react-hot-toast";
import { Button } from "@material-tailwind/react";

function ApplicationLogin() {
  const context = useContext(MyContext);
  const { setApiFormData } = context;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const id = toast.loading("Signing in ....");
    setLoading(true);
    setError("");

    const data = { email, password };

    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: "https://admin.babuedu.com/api/auth/login",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
      auth: {
        username: "web-babugroup",
        password: "YmFidWdyb3VwQDIwMjQ=",
      },
    };
    
    try {
      const response = await axios.request(config);
      console.log("Login Success:", response.data);
      sessionStorage.setItem("token", response.data.token);
      sessionStorage.setItem("fee", JSON.stringify(response?.data?.semesters[0]));
      setApiFormData(response?.data?.student);
      sessionStorage.setItem("applicationData", JSON.stringify(response?.data?.data));

      setTimeout(() => {
        navigate("/basic_info");
        toast.success(response.data.message, { id });
      }, 1000);
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      setError(
        error.response?.data?.message || "Login failed. Please try again."
      );
      toast.error(error?.response?.data?.message, { id });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container my-12 mx-auto pt-5 pb-[200px] flex justify-center">
        <div className="bg-white rounded-lg shadow-lg p-4 lg:p-8 w-full  grid lg:grid-cols-2">
          <div className=" lg:p-4">
            <h4 className="text-2xl font-bold text-center">
              Login to Fill Application Form
            </h4>
            <form className="mt-6 mx-auto w-80 sm:w-96" onSubmit={handleLogin}>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block mb-2 text-sm">Email</label>
                  <input
                    type="email"
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-slate-500"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm ">Password</label>
                  <input
                    type="password"
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-slate-500"
                    placeholder="Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="flex items-center mt-2">
                <input
                  type="checkbox"
                  id="remember"
                  className="h-4 w-4 cursor-pointer border border-slate-300 rounded checked:bg-slate-800"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 text-sm text-slate-600"
                >
                  Remember Me
                </label>
              </div>

              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

              <button
                type="submit"
                className="w-full mt-4 rounded-md py-2 px-4 text-sm bg-black text-white"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Continue to Application Form"}
              </button>

              <p className="text-center mt-6 text-sm ">
                Don&apos;t have an account?
                <NavLink to="/signup" className="ml-1 font-semibold underline">
                  Fill Registration Form
                </NavLink>
              </p>
            </form>
          </div>
          <div className="lg:border-l-2 p-2 mt-4 lg:mt-0 lg:p-4">
            <h4 className="text-xl font-semibold mb-3">Application Process</h4>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              <li>Log In to Application Form.</li>
              <li>
                Fill the Application Form and Upload all necessary Documents.
              </li>
              <li>Your details will be verified by college officials.</li>
              <li>Verification process takes up to 72 hours.</li>
              <li>
                After verification, you will be redirected to pay 10% of your
                selected course fee.
              </li>
              <li>
                Upon successful payment, you will gain access to the student
                panel.
              </li>
              <li>
                Your admission will be confirmed after the completion of the
                process.
              </li>
            </ul>
            <p className="text-center mt-6 text-lg font-semibold flex flex-col items-center">
              Already completed Application Form?
              <NavLink to="/signup" className="ml-1 font-semibold ">
                <Button
                  color="amber"
                  className="flex items-center gap-2"
                  size="sm"
                >
                  Login To Student Panel{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                    />
                  </svg>
                </Button>
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ApplicationLogin;
