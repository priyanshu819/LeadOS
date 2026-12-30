import { motion } from "motion/react";
import DashboardPreview from "./DashboardPreview";
function Hero() {
    return (
        <section
            id="home"
            className="relative isolate overflow-hidden min-h-[75vh] flex flex-col items-center justify-center text-center px-4 md:px-6 py-16 md:py-24 bg-linear-to-b from-indigo-50 to-white"
        >
            {/* Normal Grid Background */}

            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 pointer-events-none"
                style={{
                    backgroundImage: `
                   linear-gradient(to right, rgba(99, 102, 241, 0.12) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(99, 102, 241, 0.12) 1px, transparent 1px)
                                  `,
                    backgroundSize: "40px 40px",
                    maskImage: "linear-gradient(to bottom, black 0%, transparent 85%)"
                }}
            />

            <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-medium"
            >
                ✦ AI-Powered Affiliate Automation
            </motion.span>

            <motion.h1
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-6xl font-bold text-slate-900 mt-6 md:mt-8 leading-tight"
            >
                Automate Your Marketing.
                <br />

                <span className="text-indigo-600">
                    Accelerate Your Growth.
                </span>

            </motion.h1>

            <motion.p
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-base md:text-lg text-slate-600 max-w-2xl mt-5 md:mt-6"
            >
                Generate leads, automate follow-ups, manage customers
                and grow your affiliate business with the power of AI.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-wrap justify-center gap-5 mt-8"
            >

                <a href="/register"
                    className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition">
                    Get Started →
                </a>

                <a href="#process"
                    className="border border-slate-300 px-8 py-4 rounded-xl font-semibold hover:bg-slate-100 transition">
                    Explore Platform
                </a>

            </motion.div>

            <DashboardPreview />

        </section>
    );
}

export default Hero;