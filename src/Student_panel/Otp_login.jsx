import React, { useState } from "react";
import Layout from "../layout/Layout"; // Importing Layout

function OtpLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  // Function to send OTP
  const sendOtp = () => {
    if (phone.length === 10) {
      setOtpSent(true);
      setIsResendDisabled(true);
      setTimer(60);

      console.log(`OTP sent to ${phone}`);

      // Start countdown timer
      const countdown = setInterval(() => {
        setTimer((prev) => {
          if (prev === 1) {
            clearInterval(countdown);
            setIsResendDisabled(false); // Enable resend button after 60 sec
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      alert("Enter a valid 10-digit phone number!");
    }
  };

  // Function to verify OTP (Replace with actual API)
  const verifyOtp = () => {
    if (otp.length === 6) {
      alert("OTP Verified! Logging in...");
      // Redirect to student panel after successful verification
    } else {
      alert("Invalid OTP! Please try again.");
    }
  };

  return (
    <Layout>
      <div className="flex items-center justify-center pb-[200px] pt-12 bg-gray-100">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-semibold text-center text-blue-600 mb-3">
            Student OTP Login
          </h2>

          {!otpSent ? (
            <>
              <label className="block text-gray-600 text-sm mb-2">
                Enter your phone number
              </label>
              <input
                type="text"
                placeholder="Phone Number"
                maxLength="10"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition-all mb-4"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <button
                onClick={sendOtp}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
              >
                Send OTP
              </button>
            </>
          ) : (
            <>
              <p className="text-green-600 text-sm mb-3">
                OTP sent to {phone}
              </p>
              <p className="text-gray-500 text-sm mb-4">
                Time left: {timer}s
              </p>

              <label className="block text-gray-600 text-sm mb-2">
                Enter OTP
              </label>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none transition-all mb-4"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />

              <button
                onClick={verifyOtp}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
              >
                Login
              </button>

              <button
                onClick={sendOtp}
                disabled={isResendDisabled}
                className={`w-full mt-3 py-3 rounded-lg font-semibold transition-all ${
                  isResendDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                Resend OTP
              </button>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default OtpLogin;
