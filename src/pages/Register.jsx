import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import OTPVerification from "../components/OTPVerification";

import { HiUser, HiUserAdd, HiMail, HiLockClosed, HiEye, HiEyeOff, HiArrowRight } from "react-icons/hi";
function Register() {

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        acceptTerms: false
    });

    const [showPassword, setShowPassword] = useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");
    const [showOTP, setShowOTP] = useState(false);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));

        setError("");
        setMessage("");
    };

    // Password Strength

    const passwordRules = [
        formData.password.length >= 8,
        /[A-Z]/.test(formData.password),
        /[a-z]/.test(formData.password),
        /[0-9]/.test(formData.password),
        /[^A-Za-z0-9]/.test(formData.password)
    ];

    const strength = passwordRules.filter(Boolean).length;

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setMessage("");

        if (formData.fullName.trim().length < 2) {
            setError("Please enter a valid full name.");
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

        if (!formData.acceptTerms) {
            setError("Please accept the terms and conditions.");
            return;
        }

        setLoading(true);

        try {
            setShowOTP(true);
        } finally {
            setLoading(false);
        }
    };
    const handleVerifyOTP = async (otp) => {
        // FastAPI verification API will be connected here.
        throw new Error("OTP verification backend is not connected yet.");
    };

    const handleResendOTP = async () => {
        // FastAPI resend API will be connected here.
        throw new Error("Email service is not connected yet.");
    };

    if (showOTP) {
        return (
            <OTPVerification
                email={formData.email}
                onVerify={handleVerifyOTP}
                onResend={handleResendOTP}
            />
        );
    }

    return (

        <div>

            {/* Registration Heading */}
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

                    <HiUserAdd
                        size={25}
                        className="text-indigo-600"
                    />

                </div>

                <h1 className="text-3xl font-bold
                 tracking-tight text-slate-900">

                    Create your account

                </h1>

                <p className="text-sm text-slate-500 mt-2">

                    Start your growth journey with LeadOS.

                </p>

            </motion.div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Full Name Input */}
                <div>

                    <label
                        htmlFor="fullName"
                        className="block text-sm font-medium
               text-slate-700 mb-2"
                    >
                        Full Name
                    </label>

                    <div className="relative">

                        <HiUser
                            size={20}
                            className="absolute left-4 top-1/2
                 -translate-y-1/2
                 text-slate-400 pointer-events-none"
                        />

                        <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            autoComplete="name"
                            required

                            className="w-full pl-12 pr-4 py-3
                 rounded-xl bg-white/60
                 border border-slate-200
                 text-sm text-slate-800
                 outline-none
                 focus:border-indigo-500
                 focus:ring-4 focus:ring-indigo-500/10
                 transition-all duration-300"
                        />

                    </div>

                </div>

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
                 border border-slate-200
                 text-sm text-slate-800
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
                            placeholder="Create a strong password"
                            autoComplete="new-password"
                            required

                            className="w-full pl-12 pr-12 py-3
                 rounded-xl bg-white/60
                 border border-slate-200
                 text-sm text-slate-800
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

                    <div className="space-y-2">

                        <div className="flex gap-1">

                            {[1, 2, 3, 4, 5].map((level) => (

                                <div
                                    key={level}

                                    className={`h-1.5 flex-1 rounded-full
                      transition-colors duration-300

            ${strength >= level
                                            ? strength <= 2
                                                ? "bg-red-500"
                                                : strength <= 4
                                                    ? "bg-amber-500"
                                                    : "bg-green-500"
                                            : "bg-slate-200"
                                        }`}
                                />

                            ))}

                        </div>

                        <p className="text-xs text-slate-500">

                            Password Strength:{" "}

                            <span className="font-semibold">

                                {strength <= 2
                                    ? "Weak"
                                    : strength <= 4
                                        ? "Moderate"
                                        : "Strong"
                                }

                            </span>

                        </p>

                        <p className="text-xs text-slate-500 leading-relaxed">

                            Use at least 8 characters, including uppercase,
                            lowercase, a number and a special character.

                        </p>

                    </div>

                )}

                {/* Confirm Password Input */}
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
                 text-slate-400 pointer-events-none"
                        />

                        <input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Re-enter your password"
                            autoComplete="new-password"
                            required

                            className="w-full pl-12 pr-12 py-3
                 rounded-xl bg-white/60
                 border border-slate-200
                 text-sm text-slate-800
                 outline-none
                 focus:border-indigo-500
                 focus:ring-4 focus:ring-indigo-500/10
                 transition-all duration-300"
                        />

                        <button
                            type="button"
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                            aria-label={
                                showConfirmPassword
                                    ? "Hide confirm password"
                                    : "Show confirm password"
                            }

                            className="absolute right-4 top-1/2
                 -translate-y-1/2
                 text-slate-400 hover:text-indigo-600
                 cursor-pointer"
                        >

                            {showConfirmPassword
                                ? <HiEyeOff size={20} />
                                : <HiEye size={20} />
                            }

                        </button>

                    </div>

                    {formData.confirmPassword && (

                        <p className={`text-xs mt-2 ${formData.password === formData.confirmPassword
                            ? "text-green-600"
                            : "text-red-500"
                            }`}>

                            {formData.password === formData.confirmPassword
                                ? "Passwords match."
                                : "Passwords do not match."
                            }

                        </p>

                    )}

                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start gap-3">

                    <input
                        id="acceptTerms"
                        type="checkbox"
                        name="acceptTerms"
                        checked={formData.acceptTerms}
                        onChange={handleChange}
                        required

                        className="w-4 h-4 mt-1
               accent-indigo-600
               cursor-pointer shrink-0"
                    />

                    <div className="text-sm text-slate-600 leading-relaxed">

                        <label htmlFor="acceptTerms">
                            I agree to the{" "}
                        </label>

                        <Link
                            to="/terms"
                            className="font-medium text-indigo-600
                 hover:underline"
                        >
                            Terms of Service
                        </Link>

                        {" "}and{" "}

                        <Link
                            to="/privacy"
                            className="font-medium text-indigo-600
                 hover:underline"
                        >
                            Privacy Policy.
                        </Link>

                    </div>

                </div>

                {/* Error Message */}
                {error && (

                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"

                        className="text-sm text-red-600
               bg-red-50 border border-red-200
               rounded-xl p-3"
                    >

                        {error}

                    </motion.p>

                )}

                {/* Create Account Button */}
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

                            Creating account...
                        </>

                    ) : (

                        <>
                            Create Account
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
               rounded-xl p-3"
                    >

                        {message}

                    </p>

                )}

            </form>

            {/* Login Link */}
            <div className="mt-7 pt-6 border-t
                border-slate-200/70 text-center">

                <p className="text-sm text-slate-500">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="font-semibold text-indigo-600
                 hover:text-indigo-800
                 transition-colors"
                    >

                        Sign In

                    </Link>

                </p>

            </div>
        </div>

    );
}

export default Register;