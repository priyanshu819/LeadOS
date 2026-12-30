import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";

import {
  HiShieldCheck,
  HiLockClosed,
  HiEye,
  HiEyeOff,
  HiArrowRight,
  HiArrowLeft
} from "react-icons/hi";

function ResetPassword() {

  const location = useLocation();

  const token = location.state?.resetToken;

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  // Handle Input Changes

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    setError("");
  };


  // Password Validation Rules

  const passwordRules = [
    {
      label: "At least 8 characters",
      valid: formData.password.length >= 8
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(formData.password)
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(formData.password)
    },
    {
      label: "One number",
      valid: /[0-9]/.test(formData.password)
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(formData.password)
    }
  ];

  const strength = passwordRules.filter(
    rule => rule.valid
  ).length;


  // Reset Password

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    if (!token) {
      setError("Please complete OTP verification first.");
      return;
    }

    if (strength !== 5) {
      setError("Please meet all password requirements.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {

      // FastAPI Reset Password API will be connected here.

      throw new Error(
        "Password reset backend is not connected yet."
      );

    } catch (error) {

      setError(error.message || "Unable to reset password.");

    } finally {

      setLoading(false);

    }
  };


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

          <HiShieldCheck
            size={26}
            className="text-indigo-600"
          />

        </div>

        <h1 className="text-3xl font-bold
                       tracking-tight text-slate-900">

          Reset your password

        </h1>

        <p className="text-sm text-slate-500
                      leading-relaxed mt-3">

          Create a new strong password to securely
          access your LeadOS account.

        </p>

      </motion.div>


      {/* Missing Reset Token */}

      {!token && (

        <div className="mb-6 p-4 rounded-xl
                        bg-amber-50 border
                        border-amber-200">

          <p className="text-sm text-amber-700">

            Please complete email OTP verification
            before resetting your password.

          </p>

          <Link
            to="/forgot-password"
            className="inline-block mt-3
                       text-sm font-semibold
                       text-indigo-600
                       hover:text-indigo-800"
          >

            Verify Email Again

          </Link>

        </div>

      )}


      {/* Reset Password Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* New Password */}

        <div>

          <label
            htmlFor="password"
            className="block text-sm font-medium
                       text-slate-700 mb-2"
          >

            New Password

          </label>

          <div className="relative">

            <HiLockClosed
              size={20}
              className="absolute left-4 top-1/2
                         -translate-y-1/2
                         text-slate-400
                         pointer-events-none"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter new password"
              autoComplete="new-password"
              required

              className="w-full pl-12 pr-12 py-3
                         rounded-xl bg-white/60
                         border border-slate-200
                         text-sm text-slate-800
                         outline-none
                         focus:border-indigo-500
                         focus:ring-4
                         focus:ring-indigo-500/10
                         transition-all duration-300"
            />

            <button
              type="button"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              onClick={() => setShowPassword(prev => !prev)}
              className="absolute right-4 top-1/2
                         -translate-y-1/2
                         text-slate-400
                         hover:text-indigo-600
                         cursor-pointer"
            >

              {showPassword
                ? <HiEyeOff size={20} />
                : <HiEye size={20} />
              }

            </button>

          </div>

        </div>


        {/* Password Strength Indicator */}

        {formData.password && (

          <div>

            <div className="flex gap-1.5">

              {[1, 2, 3, 4, 5].map(level => (

                <div
                  key={level}
                  className={`h-1.5 flex-1 rounded-full
                    transition-colors duration-300
                    ${
                      strength >= level
                        ? strength <= 2
                          ? "bg-red-500"
                          : strength <= 4
                            ? "bg-amber-500"
                            : "bg-green-500"
                        : "bg-slate-200"
                    }
                  `}
                />

              ))}

            </div>

            <p className="mt-2 text-xs text-slate-500">

              Password requirements:{" "}

              {strength}/5 completed

            </p>

            <div className="mt-3 space-y-1.5">

              {passwordRules.map(rule => (

                <p
                  key={rule.label}
                  className={`text-xs ${
                    rule.valid
                      ? "text-green-600"
                      : "text-slate-500"
                  }`}
                >

                  {rule.valid ? "✓" : "○"} {rule.label}

                </p>

              ))}

            </div>

          </div>

        )}


        {/* Confirm Password */}

        <div>

          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium
                       text-slate-700 mb-2"
          >

            Confirm Password

          </label>

          <div className="relative">

            <HiLockClosed
              size={20}
              className="absolute left-4 top-1/2
                         -translate-y-1/2
                         text-slate-400
                         pointer-events-none"
            />

            <input
              id="confirmPassword"
              name="confirmPassword"
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm new password"
              autoComplete="new-password"
              required

              className="w-full pl-12 pr-12 py-3
                         rounded-xl bg-white/60
                         border border-slate-200
                         text-sm text-slate-800
                         outline-none
                         focus:border-indigo-500
                         focus:ring-4
                         focus:ring-indigo-500/10
                         transition-all duration-300"
            />

            <button
              type="button"
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              onClick={() =>
                setShowConfirmPassword(prev => !prev)
              }
              className="absolute right-4 top-1/2
                         -translate-y-1/2
                         text-slate-400
                         hover:text-indigo-600
                         cursor-pointer"
            >

              {showConfirmPassword
                ? <HiEyeOff size={20} />
                : <HiEye size={20} />
              }

            </button>

          </div>

          {formData.confirmPassword && (

            <p className={`mt-2 text-xs ${
              formData.password === formData.confirmPassword
                ? "text-green-600"
                : "text-red-600"
            }`}>

              {formData.password === formData.confirmPassword
                ? "Passwords match."
                : "Passwords do not match."
              }

            </p>

          )}

        </div>


        {/* Error Message */}

        {error && (

          <p
            role="alert"
            className="text-sm text-red-600
                       bg-red-50 border
                       border-red-100 rounded-xl p-3"
          >

            {error}

          </p>

        )}


        {/* Submit Button */}

        <motion.button
          type="submit"
          disabled={loading || !token}

          whileHover={
            loading || !token ? {} : { scale: 1.02 }
          }

          whileTap={
            loading || !token ? {} : { scale: 0.98 }
          }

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

              Resetting Password...

            </>

          ) : (

            <>

              Reset Password

              <HiArrowRight size={19} />

            </>

          )}

        </motion.button>

      </form>


      {/* Back to Login */}

      <div className="mt-7 pt-6
                      border-t border-slate-200/70">

        <Link
          to="/login"
          className="flex items-center
                     justify-center gap-2
                     text-sm font-semibold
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

export default ResetPassword;