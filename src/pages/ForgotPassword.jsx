import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import OTPVerification from "../components/OTPVerification";

import {
  HiMail,
  HiKey,
  HiArrowRight,
  HiArrowLeft
} from "react-icons/hi";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showOTP, setShowOTP] = useState(false);


  // Send OTP

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setLoading(true);
    setMessage("");

    try {

      // FastAPI Forgot Password API will be connected here.

      setShowOTP(true);

    } catch (error) {

      setMessage(error.message || "Unable to send OTP.");

    } finally {

      setLoading(false);

    }
  };


  // Verify OTP

  const handleVerifyOTP = async (otp) => {

    // Backend will verify OTP and return a reset token.

    throw new Error(
      "OTP verification backend is not connected yet."
    );

  };


  // Resend OTP

  const handleResendOTP = async () => {

    // Backend will resend password reset OTP.

    throw new Error(
      "Email service is not connected yet."
    );

  };


  // Display OTP Verification Component

  if (showOTP) {
    return (
      <div>

        <OTPVerification
          email={email}
          onVerify={handleVerifyOTP}
          onResend={handleResendOTP}
        />

        <button
          type="button"
          onClick={() => setShowOTP(false)}
          className="mt-6 w-full flex items-center
                     justify-center gap-2 text-sm
                     font-semibold text-indigo-600
                     hover:text-indigo-800
                     transition-colors cursor-pointer"
        >

          <HiArrowLeft size={18} />

          Change Email Address

        </button>

      </div>
    );
  }


  return (

    <div>

      {/* Heading */}

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-7"
      >

        <div className="w-12 h-12 flex items-center
                        justify-center rounded-xl
                        bg-indigo-100/80
                        border border-indigo-200
                        shadow-sm mb-5">

          <HiKey
            size={25}
            className="text-indigo-600"
          />

        </div>

        <h1 className="text-3xl font-bold
                       tracking-tight text-slate-900">

          Forgot your password?

        </h1>

        <p className="text-sm text-slate-500
                      leading-relaxed mt-3">

          No worries! Enter your registered email
          address to receive a 6-digit verification
          code and securely reset your password.

        </p>

      </motion.div>


      {/* Forgot Password Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>

          <label
            htmlFor="email"
            className="block text-sm font-medium
                       text-slate-700 mb-2"
          >

            Email Address

          </label>

          <div className="relative">

            <HiMail
              size={20}
              className="absolute left-4 top-1/2
                         -translate-y-1/2
                         text-slate-400
                         pointer-events-none"
            />

            <input
              id="email"
              type="email"
              name="email"
              value={email}

              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}

              placeholder="you@example.com"
              autoComplete="email"
              required

              className="w-full pl-12 pr-4 py-3
                         rounded-xl bg-white/60
                         border border-slate-200
                         text-sm text-slate-800
                         outline-none
                         focus:border-indigo-500
                         focus:ring-4
                         focus:ring-indigo-500/10
                         transition-all duration-300"
            />

          </div>

        </div>


        {/* Submit Button */}

        <motion.button
          type="submit"
          disabled={loading}

          whileHover={loading ? {} : { scale: 1.02 }}
          whileTap={loading ? {} : { scale: 0.98 }}

          className="w-full flex items-center
                     justify-center gap-2
                     py-3.5 rounded-xl
                     bg-linear-to-r
                     from-indigo-600 to-blue-600
                     text-white font-semibold
                     shadow-lg shadow-indigo-500/25
                     transition-all duration-300
                     disabled:opacity-60
                     disabled:cursor-not-allowed
                     cursor-pointer"
        >

          {loading ? (

            <>

              <span className="w-5 h-5 rounded-full
                               border-2 border-white/40
                               border-t-white
                               animate-spin" />

              Please wait...

            </>

          ) : (

            <>

              Send OTP

              <HiArrowRight size={19} />

            </>

          )}

        </motion.button>


        {/* Feedback Message */}

        {message && (

          <p
            role="alert"
            className="text-sm text-red-600
                       bg-red-50
                       border border-red-100
                       rounded-xl p-3"
          >

            {message}

          </p>

        )}

      </form>


      {/* Back to Login */}

      <div className="mt-7 pt-6 border-t
                      border-slate-200/70">

        <Link
          to="/login"
          className="flex items-center justify-center
                     gap-2 text-sm font-semibold
                     text-indigo-600
                     hover:text-indigo-800
                     transition-colors"
        >

          <HiArrowLeft size={18} />

          Back to Sign In

        </Link>

      </div>

    </div>

  );
}

export default ForgotPassword;