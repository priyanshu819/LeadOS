import PageHeader from "../components/PageHeader";
import { motion } from "motion/react";


import {  HiCheckCircle,  HiUserGroup,  HiChip,  HiLightningBolt,  HiChartBar,  HiArrowDown,  HiEye,  HiFlag} from "react-icons/hi";
import Founder from "../components/Founder";

const highlights = [
  "Intelligent Lead Management",
  "AI-Powered Decision Making",
  "Automated Marketing Workflows",
  "Data-Driven Business Growth"
];

const workflows = [
  {
    title: "Lead Acquisition",
    description: "Capture and organize potential customers.",
    icon: HiUserGroup
  },
  {
    title: "AI Qualification",
    description: "Identify promising leads using AI.",
    icon: HiChip
  },
  {
    title: "Smart Follow-ups",
    description: "Automate personalized communication.",
    icon: HiLightningBolt
  },
  {
    title: "Growth Analytics",
    description: "Monitor performance and conversions.",
    icon: HiChartBar
  }
];

const purpose = [
  {
    id: "vision",
    number: "01",
    label: "The Future",
    title: "Our Vision",
    icon: HiEye,

    description:
      "To make intelligent marketing automation accessible to businesses of every size, enabling them to grow smarter and operate more efficiently.",

    points: [
      "Accessible AI Technology",
      "Intelligent Business Growth",
      "Global Digital Empowerment"
    ],

    background: "from-indigo-50 via-white to-violet-50",
    iconBackground: "from-indigo-600 to-violet-600",
    textColor: "text-indigo-600",
    borderColor: "border-indigo-100"
  },

  {
    id: "mission",
    number: "02",
    label: "The Action",
    title: "Our Mission",
    icon: HiFlag,

    description:
      "To simplify lead management, automate repetitive marketing tasks and help affiliate marketers build meaningful customer relationships.",

    points: [
      "Simplified Lead Management",
      "Intelligent Automation",
      "Customer-Centric Innovation"
    ],

    background: "from-blue-50 via-white to-cyan-50",
    iconBackground: "from-blue-600 to-cyan-600",
    textColor: "text-blue-600",
    borderColor: "border-blue-100"
  }
];

function About() {

  return (

    <div className="bg-white">

      <PageHeader
        badge="Discover Our Story"
        title="About"
        highlight="LeadOS"
        description="Building intelligent marketing automation to help businesses capture leads, simplify workflows and accelerate growth."
        breadcrumb="About Us"
      />

      {/* Company Introduction */}
      <section className="max-w-7xl mx-auto px-5
                    md:px-8 py-12 md:py-20">

  <div className="grid grid-cols-1 lg:grid-cols-2
                  items-center gap-12 lg:gap-16">

    {/* Left Side - Company Introduction */}

    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >

      <span className="text-xs font-semibold
                       tracking-widest text-indigo-600
                       uppercase">

        Who We Are

      </span>

      <h2 className="mt-4 text-3xl md:text-5xl
                     font-bold tracking-tight
                     text-slate-900 leading-tight">

        Simplifying Marketing.

        <span className="block text-indigo-600 mt-2">
          Amplifying Growth.
        </span>

      </h2>

      <p className="mt-6 text-slate-600
                    leading-relaxed">

        LeadOS is an AI-powered lead management
        and marketing automation platform being
        built to simplify the way affiliate marketers
        and businesses manage their marketing operations.

      </p>

      <p className="mt-4 text-slate-600
                    leading-relaxed">

        Our goal is to bring lead management,
        artificial intelligence, customer engagement
        and automated workflows into a single
        intelligent workspace.

      </p>


      {/* Key Highlights */}

      <div className="mt-8 space-y-4">

        {highlights.map((item, index) => (

          <motion.div
            key={item}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.1
            }}
            className="flex items-center gap-3"
          >

            <HiCheckCircle
              size={22}
              className="text-indigo-600 shrink-0"
            />

            <span className="text-sm md:text-base
                             font-medium text-slate-700">

              {item}

            </span>

          </motion.div>

        ))}

      </div>

    </motion.div>


    {/* Right Side - AI Workflow */}

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}

      className="relative isolate overflow-hidden
                 rounded-3xl border border-indigo-100
                 bg-linear-to-br from-indigo-50
                 via-white to-blue-50
                 p-5 md:p-8
                 shadow-xl shadow-indigo-100/50"
    >

      {/* Background Glow */}

      <div className="absolute -z-10 top-0 right-0
                      w-64 h-64 rounded-full
                      bg-indigo-300/30 blur-3xl
                      pointer-events-none"
      />


      {/* Workflow Header */}

      <div className="flex items-center gap-3 mb-6">

        <div className="w-12 h-12 flex items-center
                        justify-center rounded-xl
                        bg-indigo-600 text-white
                        shadow-lg shadow-indigo-300/50">

          <HiChip size={26} />

        </div>

        <div>

          <h3 className="font-bold text-slate-900">
            LeadOS Intelligence
          </h3>

          <p className="text-xs text-slate-500 mt-1">
            AI-powered workflow concept
          </p>

        </div>

      </div>


      {/* Workflow Cards */}

      <div className="space-y-2">

        {workflows.map((item, index) => {

          const Icon = item.icon;

          return (

            <div key={item.title}>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}

                transition={{
                  duration: 0.4,
                  delay: index * 0.15
                }}

                whileHover={{ y: -3 }}

                className="flex items-center gap-4
                           bg-white/70 backdrop-blur-xl
                           border border-white
                           rounded-2xl p-4
                           shadow-sm hover:shadow-md
                           transition-shadow duration-300"
              >

                <div className="w-11 h-11 shrink-0
                                flex items-center
                                justify-center
                                rounded-xl bg-indigo-100
                                text-indigo-600">

                  <Icon size={23} />

                </div>

                <div>

                  <h4 className="font-semibold
                                 text-sm text-slate-800">

                    {item.title}

                  </h4>

                  <p className="text-xs text-slate-500
                                mt-1 leading-relaxed">

                    {item.description}

                  </p>

                </div>

              </motion.div>


              {/* Connecting Arrow */}

              {index < workflows.length - 1 && (

                <div className="flex justify-center py-2">

                  <HiArrowDown
                    size={18}
                    className="text-indigo-400"
                  />

                </div>

              )}

            </div>

          );

        })}

      </div>


      <p className="mt-5 text-center text-xs
                    text-slate-500">

        From lead acquisition to business growth.

      </p>

    </motion.div>

  </div>

</section>

      {/* Vision and Mission */}
      <section className="relative isolate overflow-hidden
                    bg-slate-50/70 py-16 md:py-24">

  {/* Background Glow */}

  <div className="absolute -z-10 top-0 left-1/2
                  -translate-x-1/2 w-80 h-80
                  md:w-150 md:h-100
                  bg-indigo-200/30 blur-[100px]
                  rounded-full pointer-events-none"
  />

  <div className="max-w-7xl mx-auto px-5 md:px-8">

    {/* Section Heading */}

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto text-center mb-12"
    >

      <span className="text-xs font-semibold
                       tracking-widest text-indigo-600
                       uppercase">

        Our Purpose

      </span>

      <h2 className="mt-4 text-3xl md:text-5xl
                     font-bold tracking-tight
                     text-slate-900 leading-tight">

        Driven by a{" "}

        <span className="bg-linear-to-r
                         from-indigo-600 to-blue-600
                         bg-clip-text text-transparent">

          Bigger Purpose.

        </span>

      </h2>

      <p className="mt-5 text-sm md:text-base
                    text-slate-600 leading-relaxed">

        Building a future where intelligent automation
        empowers every business.

      </p>

    </motion.div>


    {/* Vision and Mission Cards */}

    <div className="grid grid-cols-1 md:grid-cols-2
                    gap-6 md:gap-8">

      {purpose.map((item, index) => {

        const Icon = item.icon;

        return (

          <motion.article
            key={item.id}

            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}

            transition={{
              duration: 0.5,
              delay: index * 0.15
            }}

            whileHover={{ y: -6 }}

            className={`
              relative isolate overflow-hidden
              flex flex-col
              rounded-3xl border
              bg-linear-to-br
              ${item.background}
              ${item.borderColor}
              backdrop-blur-xl
              p-6 md:p-10
              shadow-lg shadow-slate-200/50
              hover:shadow-xl
              transition-shadow duration-300
            `}
          >

            {/* Decorative Number */}

            <span
              aria-hidden="true"
              className="absolute -z-10 top-3 right-6
                         text-8xl font-bold
                         text-slate-200/60
                         select-none"
            >

              {item.number}

            </span>


            {/* Icon */}

            <div className={`
              w-14 h-14 flex items-center
              justify-center rounded-2xl
              bg-linear-to-br
              ${item.iconBackground}
              text-white shadow-lg
            `}>

              <Icon size={28} />

            </div>


            {/* Card Label */}

            <span className={`
              mt-6 text-xs font-semibold
              tracking-widest uppercase
              ${item.textColor}
            `}>

              {item.number} — {item.label}

            </span>


            {/* Card Title */}

            <h3 className="mt-3 text-2xl md:text-3xl
                           font-bold text-slate-900">

              {item.title}

            </h3>


            {/* Description */}

            <p className="mt-4 text-sm md:text-base
                          text-slate-600 leading-relaxed">

              {item.description}

            </p>


            {/* Key Points */}

            <div className="mt-auto pt-8">

              <div className="border-t border-slate-200/80
                              pt-6 space-y-4">

                {item.points.map((point) => (

                  <div
                    key={point}
                    className="flex items-center gap-3"
                  >

                    <HiCheckCircle
                      size={21}
                      className={`${item.textColor} shrink-0`}
                    />

                    <span className="text-sm font-medium
                                     text-slate-700">

                      {point}

                    </span>

                  </div>

                ))}

              </div>

            </div>

          </motion.article>

        );

      })}

    </div>

  </div>

</section>
      

      {/* Technology Stack */}

      {/* Founder Section */}
      <Founder />

      {/* Call to Action */}

    </div>

  );
}

export default About;