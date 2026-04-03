import React, { useState } from "react";
import "./LoginModal.css";
import { initiateLogin, requestOtp, verifyOtp } from "../../../api/services";
import { useAuth } from "../../../context/AuthContext";

const LoginModal = ({ isOpen, onClose }) => {

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpId, setOtpId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [askName, setAskName] = useState(false);

  if (!isOpen) return null;

  /* ================= STEP 1: INITIATE LOGIN ================= */
  const handleContinue = async () => {

    
    if (!email.trim() || !phone.trim()) {
      alert("Enter email and phone");
      return;
    }

    try {
      setLoading(true);

      const res = await initiateLogin({
        email,
        phone
      });

      const data = res.data;

      // backend must send this flag
      if (data.isNewUser) {
        setIsNewUser(true);
        setAskName(true);
      } else {
        sendOtp();
      }

    } catch (err) {
      alert(err.response?.data?.message || "Failed to initiate login");
    } finally {
      setLoading(false);
    }
    
  };

  /* ================= STEP 2: SEND OTP ================= */
  const sendOtp = async () => {

    if (isNewUser && !name.trim()) {
      alert("Enter your name");
      return;
    }

    try {

      const res = await requestOtp({
        email,
        phone,
        ...(isNewUser && { name })
      });

      setOtpSent(true);
      setOtpId(res.data.id);
      alert("OTP sent to your email");

    } catch (err) {
      alert(err.response?.data?.message || "Failed to send OTP");
    }
  };

  /* ================= STEP 3: VERIFY OTP ================= */
  const handleVerifyOtp = async () => {

    if (!otp) {
      alert("Enter OTP");
      return;
    }

    if (!otpId) {
      alert("Session expired. Request OTP again.");
      return;
    }

    try {
      setLoading(true);

      const res = await verifyOtp({
        id: otpId,
        otp,
        name

      });

      const data = res.data;

      login(
        data.user || { email, phone },
        data.accessToken || data.token
      );

      alert("Login successful ✅");
      onClose();

    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-modal" onClick={(e)=>e.stopPropagation()}>

        <h2>Login to Recello</h2>

        {!otpSent && (
          <>
            {/* EMAIL */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            {/* PHONE */}
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e)=>setPhone(e.target.value)}
            />

            {/* NAME (only for new user) */}
            {askName && (
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
              />
            )}

            <button
              className="send-otp"
              onClick={askName ? sendOtp : handleContinue}
            >
              {loading ? "Processing..." : "Continue"}
            </button>
          </>
        )}

        {otpSent && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e)=>setOtp(e.target.value)}
            />

            <button className="verify-otp" onClick={handleVerifyOtp}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

        <button className="close-btn" onClick={onClose}>✕</button>

      </div>
    </div>
  );
};

export default LoginModal;