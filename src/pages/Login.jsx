import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import {HiMail,  HiLockClosed,  HiEye,  HiEyeOff,  HiArrowRight} from "react-icons/hi";
function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    setMessage("");

    try {

      // Temporary simulation until FastAPI integration

      await new Promise((resolve) =>
        setTimeout(resolve, 1000)
      );

      setMessage(
        "Form validated. Authentication backend is not connected yet."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div>

      {/* Login Heading */}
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

    <HiLockClosed
      size={25}
      className="text-indigo-600"
    />

  </div>

  <h1 className="text-3xl font-bold
                 tracking-tight text-slate-900">

    Welcome back!

  </h1>

  <p className="text-sm text-slate-500 mt-2">

    Sign in to your LeadOS workspace.

  </p>

</motion.div>

      {/* Login Form */}
      <form
  onSubmit={handleSubmit}
  className="space-y-5"
>

  {/* Email Input */}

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
                   text-slate-400 pointer-events-none"
      />

      <input
        id="email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        autoComplete="email"
        required

        className="w-full pl-12 pr-4 py-3
                   rounded-xl bg-white/60
                   backdrop-blur-lg
                   border border-slate-200
                   text-sm text-slate-800
                   placeholder:text-slate-400
                   outline-none
                   focus:border-indigo-500
                   focus:ring-4 focus:ring-indigo-500/10
                   transition-all duration-300"
      />

    </div>

  </div>


  {/* Password Input */}

  <div>

    <label
      htmlFor="password"
      className="block text-sm font-medium
                 text-slate-700 mb-2"
    >
      Password
    </label>

    <div className="relative">

      <HiLockClosed
        size={20}
        className="absolute left-4 top-1/2
                   -translate-y-1/2
                   text-slate-400 pointer-events-none"
      />

      <input
        id="password"
        type={showPassword ? "text" : "password"}
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
        autoComplete="current-password"
        required

        className="w-full pl-12 pr-12 py-3
                   rounded-xl bg-white/60
                   backdrop-blur-lg
                   border border-slate-200
                   text-sm text-slate-800
                   placeholder:text-slate-400
                   outline-none
                   focus:border-indigo-500
                   focus:ring-4 focus:ring-indigo-500/10
                   transition-all duration-300"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        aria-label={
          showPassword ? "Hide password" : "Show password"
        }

        className="absolute right-4 top-1/2
                   -translate-y-1/2
                   text-slate-400 hover:text-indigo-600
                   transition-colors cursor-pointer"
      >

        {showPassword
          ? <HiEyeOff size={20} />
          : <HiEye size={20} />
        }

      </button>

    </div>

  </div>


  {/* Remember Me and Forgot Password */}

  <div className="flex flex-wrap items-center
                  justify-between gap-3">

    <label className="flex items-center gap-2
                      text-sm text-slate-600
                      cursor-pointer">

      <input
        type="checkbox"
        name="rememberMe"
        checked={formData.rememberMe}
        onChange={handleChange}
        className="w-4 h-4 accent-indigo-600"
      />

      Remember me

    </label>

    <Link
      to="/forgot-password"
      className="text-sm font-medium
                 text-indigo-600 hover:text-indigo-800"
    >
      Forgot password?
    </Link>

  </div>


  {/* Sign In Button */}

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
               hover:shadow-indigo-500/40
               transition-all duration-300
               disabled:opacity-60
               disabled:cursor-not-allowed
               cursor-pointer"
  >

    {loading ? (

      <>
        <span className="w-5 h-5 rounded-full
                         border-2 border-white/40
                         border-t-white animate-spin" />

        Signing in...
      </>

    ) : (

      <>
        Sign In
        <HiArrowRight size={19} />
      </>

    )}

  </motion.button>


  {/* Submission Feedback */}

  {message && (

    <p
      role="status"
      className="text-sm text-indigo-700
                 bg-indigo-50 border border-indigo-100
                 rounded-lg p-3"
    >

      {message}

    </p>

  )}

</form>

      {/* Registration Link */}
      <div className="mt-7 pt-6 border-t
                border-slate-200/70 text-center">

  <p className="text-sm text-slate-500">

    New to LeadOS?{" "}

    <Link
      to="/register"
      className="font-semibold text-indigo-600
                 hover:text-indigo-800
                 transition-colors"
    >

      Create an account

    </Link>

  </p>

</div>

    </div>

  );
}

export default Login;
