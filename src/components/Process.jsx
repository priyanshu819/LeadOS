import React from "react";
import { HiLink, HiUserGroup, HiLightningBolt, HiMail, HiChartBar } from "react-icons/hi";
import { motion } from "motion/react";
const steps = [
    {
        id: 1,
        icon: HiLink,
        title: "Connect Your Product",
        description: "Add your affiliate product and tracking link."
    },
    {
        id: 2,
        icon: HiUserGroup,
        title: "Capture Leads",
        description: "Attract potential customers through campaigns."
    },
    {
        id: 3,
        icon: HiLightningBolt,
        title: "Qualify with AI",
        description: "Identify hot, warm and cold leads using AI."
    },
    {
        id: 4,
        icon: HiMail,
        title: "Automate Follow-ups",
        description: "Send personalized follow-ups to opted-in customers."
    },
    {
        id: 5,
        icon: HiChartBar,
        title: "Track Your Earnings",
        description: "Monitor verified sales, conversions and commissions."
    }
];
function Process() {
    return (
        <section
            id="process"
            className="py-16 md:py-24 px-4 bg-slate-50 overflow-x-hidden"
        >
            <div className="max-w-7xl mx-auto">

                <h2 className="text-3xl md:text-5xl font-bold text-center text-slate-900">
                    How LeadOS Works
                </h2>

                <p className="text-center text-slate-600 mt-4">
                    From product to profit in five simple steps.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}

                            initial={{ opacity: 0, x: -50 }}

                            whileInView={{ opacity: 1, x: 0 }}

                            viewport={{ once: true, amount: 0.2 }}

                            transition={{
                                duration: 0.6,
                                delay: index * 0.15,
                                ease: "easeOut"
                            }}

                            className="relative bg-white border border-slate-200 rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                        >

                            <span className="absolute top-3 right-4 text-sm font-bold text-indigo-500">
                                0{step.id}
                            </span>

                            <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-full flex items-center justify-center">

                                <step.icon className="text-3xl text-indigo-600" />

                            </div>

                            <h3 className="text-lg font-semibold text-slate-900 mt-5">
                                {step.title}
                            </h3>

                            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                                {step.description}
                            </p>

                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Process;