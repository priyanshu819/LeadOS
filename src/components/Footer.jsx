import { FaInstagram, FaLinkedin, FaPhoneAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const company = {
    name: "LeadOS",
    instagram: "https://www.instagram.com/lead_os.in?fqnt=MXEzdzQ3azdlNDNpdA==",
    email: "leados.831@gmail.com",
    phone: "+918957355915"
};

const founder = {
    name: "Priyanshu Tiwari",
    role: "Founder & Developer",
    instagram: "https://www.instagram.com/priyanshu_.py?evlk=MXhvejgwOGJqbXd3ag==",
    email: "priyanshutiwari8318.2@gmail.com",
    linkedin: "https://www.linkedin.com/in/priyanshu-tiwari-19622633b"

};
function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-300 px-5 md:px-10 pt-16 pb-6">

            <div className="max-w-7xl mx-auto">

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

                    {/* Brand Identity */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="col-span-2 md:col-span-1"
                    >

                        <h2 className="text-3xl font-bold text-white">
                            Lead<span className="text-yellow-200">OS</span>
                        </h2>

                        <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                            An AI-powered lead management and business
                            automation platform designed to simplify workflows
                            and accelerate business growth.
                        </p>

                        <p className="text-sm text-indigo-300 font-medium mt-4">
                            Intelligent Leads. Automated Growth.
                        </p>

                    </motion.div>

                    {/* Platform */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Platform
                        </h3>

                        <div className="flex flex-col gap-3 mt-5 text-sm">

                            <a href="#home" className="hover:text-indigo-400 transition-colors">
                                Home
                            </a>

                            <a href="#features" className="hover:text-indigo-400 transition-colors">
                                Features
                            </a>

                            <a href="#process" className="hover:text-indigo-400 transition-colors">
                                Process
                            </a>

                            <a href="#pricing" className="hover:text-indigo-400 transition-colors">
                                Pricing
                            </a>

                        </div>
                    </div>

                    {/* About Us */}
                    <div>
                        <Link
                            to="/about"
                            className="hover:text-white transition-colors"
                        >
                            About Us
                        </Link>

                        <p className="text-sm text-indigo-400 mt-5 font-medium">
                            A Startup Built by an Engineer.
                        </p>

                        <div className="flex flex-col gap-3 mt-4 text-sm">

                            <a href="/about" className="hover:text-indigo-400 transition-colors">
                                Our Story
                            </a>

                            <a href="/mission" className="hover:text-indigo-400 transition-colors">
                                Our Mission
                            </a>

                            <a href="#founder" className="hover:text-indigo-400 transition-colors">
                                Meet the Founder
                            </a>

                            <a href="/careers" className="hover:text-indigo-400 transition-colors">
                                Careers
                            </a>

                        </div>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Contact Us
                        </h3>

                        <div className="flex flex-col gap-4 mt-5 text-sm">

                            <a
                                href={company.instagram || undefined}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 hover:text-indigo-400 transition-colors"
                            >
                                <FaInstagram className="text-xl text-indigo-400" />
                                Instagram
                            </a>

                            <a
                                href={company.email ? `mailto:${company.email}` : undefined}
                                className="flex items-center gap-3 hover:text-indigo-400 transition-colors"
                            >
                                <SiGmail className="text-xl text-indigo-400" />
                                Gmail
                            </a>

                            <a
                                href={company.phone ? `tel:${company.phone}` : undefined}
                                className="flex items-center gap-3 hover:text-indigo-400 transition-colors"
                            >
                                <FaPhoneAlt className="text-lg text-indigo-400" />
                                Phone
                            </a>

                        </div>
                    </div>

                    {/* Help & Support */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Help & Support
                        </h3>

                        <div className="flex flex-col gap-3 mt-5 text-sm">

                            <a href="/help" className="hover:text-indigo-400 transition-colors">
                                Help Center
                            </a>

                            <a href="/faq" className="hover:text-indigo-400 transition-colors">
                                FAQs
                            </a>

                            <Link to="/docs" className="hover:text-white">
                                Documentation
                            </Link>

                            <a href="/support" className="hover:text-indigo-400 transition-colors">
                                Raise a Ticket
                            </a>

                        </div>
                    </div>

                </div>

                {/* Founder Section */}
                <motion.div
                    id="founder"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="border-t border-b border-slate-800 mt-12 py-8 flex flex-col md:flex-row items-center justify-between gap-6"
                >

                    {/* Founder Identity */}

                    <div className="text-center md:text-left">

                        <p className="text-xs tracking-widest text-slate-400 uppercase">
                            Founded & Developed By
                        </p>

                        <h3 className="text-2xl font-bold text-white mt-2">
                            {founder.name}
                        </h3>

                        <p className="text-sm text-indigo-400 mt-1">
                            {founder.role}
                        </p>

                    </div>

                    {/* Personal Social Icons */}

                    <div className="flex items-center gap-6">

                        <motion.a
                            href={founder.linkedin || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Founder's LinkedIn"
                            whileHover={{ scale: 1.2, y: -4 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-2xl hover:text-blue-500 transition-colors p-2"
                        >
                            <FaLinkedin />
                        </motion.a>

                        <motion.a
                            href={founder.email ? `mailto:${founder.email}` : undefined}
                            aria-label="Email the founder"
                            whileHover={{ scale: 1.2, y: -4 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-2xl hover:text-red-500 transition-colors p-2"
                        >
                            <SiGmail />
                        </motion.a>

                        <motion.a
                            href={founder.instagram || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Founder's Instagram"
                            whileHover={{ scale: 1.2, y: -4 }}
                            whileTap={{ scale: 0.9 }}
                            className="text-2xl hover:text-pink-500 transition-colors p-2"
                        >
                            <FaInstagram />
                        </motion.a>

                    </div>

                </motion.div>

                {/* Legal Section */}
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-8 text-sm text-slate-400">

                    <Link to="/privacy" className="hover:text-white">
                        Privacy Policy
                    </Link>

                    <Link to="/terms" className="hover:text-white">
                        Terms & Conditions
                    </Link>

                    <Link to="/refund" className="hover:text-white">
                        Refund Policy
                    </Link>

                    <Link to="/cookies" className="hover:text-white">
                        Cookie Policy
                    </Link>

                </div>

                {/* Copyright Section */}
                <div className="text-center mt-6">

                    <p className="text-sm text-slate-400">
                        © {new Date().getFullYear()} {company.name}.
                        All rights reserved.
                    </p>

                    <p className="text-xs text-indigo-400 mt-3 tracking-wide">
                        Engineered with passion. Built for growth.
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;