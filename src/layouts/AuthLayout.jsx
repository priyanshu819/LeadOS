import { Outlet, Link } from "react-router-dom";
import { motion } from "motion/react";
import { HiArrowLeft, HiLightningBolt } from "react-icons/hi";
import logo from "../assets/logo.png";
function AuthLayout() {
    return (
        <div className="relative isolate min-h-screen
                    overflow-hidden bg-linear-to-br
                    from-indigo-50 via-white to-blue-100
                    flex items-center justify-center
                    p-4 md:p-6">

            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="absolute -z-10 top-0 right-0
             w-80 h-80 md:w-120 md:h-120
             rounded-full bg-indigo-300/40
             blur-3xl pointer-events-none"
            />

            <div
                aria-hidden="true"
                className="absolute -z-10 bottom-0 left-0
             w-72 h-72 md:w-100 md:h-100
             rounded-full bg-blue-300/40
             blur-3xl pointer-events-none"
            />

            {/* Main Authentication Container */}
            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-6xl
             grid grid-cols-1 lg:grid-cols-2
             bg-white/40 backdrop-blur-2xl
             border border-white/80
             rounded-3xl overflow-hidden
             shadow-2xl shadow-indigo-200/50"
            >

                {/* Left Branding Panel */}
                {/* Left Branding Panel */}

                <div className="hidden lg:flex relative isolate
                overflow-hidden flex-col justify-between
                min-h-160 p-10 xl:p-12
                bg-linear-to-br
                from-slate-950 via-indigo-950 to-indigo-700
                text-white">

                    {/* Panel Background Effects */}
                    <div
                        aria-hidden="true"
                        className="absolute -z-10 top-0 right-0
             w-80 h-80 bg-indigo-500/30
             rounded-full blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute -z-10 bottom-0 left-0
             w-72 h-72 bg-blue-500/20
             rounded-full blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 pointer-events-none"
                        style={{
                            backgroundImage: `
                         linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
                         linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
                       `,
                            backgroundSize: "35px 35px"
                        }}
                    />

                    {/* Brand Logo */}
                    <Link to="/" className="w-fit">
                        <h2 className="text-3xl font-bold tracking-tight">
                            Lead<span className="text-indigo-300">OS</span>
                        </h2>

                        <p className="text-xs tracking-widest
                text-indigo-200 uppercase mt-1">
                            AI Automation Platform
                        </p>
                    </Link>

                    {/* Main Branding Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mt-10"
                    >

                        <span className="inline-flex items-center gap-2
                   px-4 py-2 rounded-full
                   bg-white/10 border border-white/20
                   backdrop-blur-lg text-xs
                   text-indigo-200 font-medium">

                            <HiLightningBolt className="text-indigo-300" />

                            AI-Powered Automation

                        </span>

                        <h1 className="text-4xl xl:text-5xl
                 font-bold leading-tight mt-6">

                            Your leads.
                            <br />

                            Your growth.
                            <br />

                            <span className="text-indigo-300">
                                On autopilot.
                            </span>

                        </h1>

                        <p className="text-indigo-200 text-sm
                leading-relaxed mt-5 max-w-md">

                            Capture leads, qualify prospects, automate follow-ups
                            and accelerate your business growth with intelligent
                            AI-powered workflows.

                        </p>

                    </motion.div>

                    {/* AI Automation Preview */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="mt-8 p-5 rounded-2xl
             bg-white/10 backdrop-blur-xl
             border border-white/20 shadow-xl"
                    >

                        <div className="flex items-center justify-between mb-4">

                            <h3 className="text-sm font-semibold">
                                AI Automation
                            </h3>

                            <span className="flex items-center gap-2
                     text-xs text-indigo-200">

                                <span className="w-2 h-2 rounded-full
                       bg-green-400 animate-pulse" />

                                Demo

                            </span>

                        </div>

                        <div className="flex flex-col gap-3">

                            {[
                                "Capture Leads",
                                "AI Qualification",
                                "Smart Follow-ups"
                            ].map((item) => (

                                <div
                                    key={item}
                                    className="flex items-center justify-between
                   bg-white/5 border border-white/10
                   rounded-lg px-4 py-3"
                                >

                                    <span className="text-sm text-indigo-100">
                                        {item}
                                    </span>

                                    <span className="text-green-300 text-xs">
                                        ✓
                                    </span>

                                </div>

                            ))}

                        </div>

                    </motion.div>

                    {/* Bottom Tagline */}
                    <p className="mt-8 text-xs text-indigo-300
              tracking-wide">

                        Intelligent Leads. Automated Growth.

                    </p>

                </div>

                {/* Right Authentication Panel */}
                <div className="relative flex flex-col
                justify-center min-w-0
                px-5 py-8 sm:px-10
                lg:px-12 xl:px-16
                bg-white/30 backdrop-blur-2xl">

                    {/* Back to Home */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2
             w-fit text-sm font-medium
             text-slate-500 hover:text-indigo-600
             transition-colors duration-300
             mb-8"
                    >
                        <HiArrowLeft size={18} />

                        Back to Home

                    </Link>

                    {/* Mobile Branding */}
                    <div className="lg:hidden flex flex-col
                items-center mb-8">

                        <Link to="/">
                            <img
                                src={logo}
                                alt="LeadOS"
                                className="w-40 h-16 object-contain"
                            />
                        </Link>

                        <p className="text-sm text-slate-500 mt-2
                text-center">

                            Intelligent Leads. Automated Growth.

                        </p>

                    </div>

                    {/* Authentication Glass */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}

                        className="relative w-full
             bg-white/45 backdrop-blur-2xl
             border border-white/80
             rounded-3xl p-5 sm:p-8
             shadow-xl shadow-indigo-200/30">


                        <Outlet />

                    </motion.div>

                    {/* Bottom Legal Links */}
                    <div className="mt-8 flex flex-wrap
                items-center justify-center
                gap-3 text-xs text-slate-500">

                        <Link
                            to="/privacy"
                            className="hover:text-indigo-600 transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <span className="text-slate-300">•</span>

                        <Link
                            to="/terms"
                            className="hover:text-indigo-600 transition-colors"
                        >
                            Terms of Service
                        </Link>

                    </div>

                    <p className="text-center text-xs
              text-slate-400 mt-4">

                        © {new Date().getFullYear()} LeadOS.
                        All rights reserved.

                    </p>

                </div>

            </motion.div>

        </div>
    );
}

export default AuthLayout;