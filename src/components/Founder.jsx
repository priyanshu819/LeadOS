import { motion } from "motion/react";
import { FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const founder = {
  name: "Priyanshu Tiwari",
  role: "Founder & Developer",
  email: "priyanshutiwari8318.2@gmail.com",
  linkedin: "https://www.linkedin.com/in/priyanshu-tiwari-19622633b",
  instagram: "https://www.instagram.com/priyanshu_.py?evlk=MXhvejgwOGJqbXd3ag=="
};

const socialLinks = [
  {
    name: "Email",
    icon: SiGmail,
    href: founder.email ? `mailto:${founder.email}` : "",
    style: "text-red-600 bg-red-50 hover:bg-red-100"
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    href: founder.linkedin,
    style: "text-blue-600 bg-blue-50 hover:bg-blue-100"
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: founder.instagram,
    style: "text-pink-600 bg-pink-50 hover:bg-pink-100"
  }
];

function Founder() {
  return (
    <section
      id="founder"
      className="relative isolate overflow-hidden
                 bg-linear-to-b from-white to-indigo-50
                 py-16 md:py-24 px-5"
    >

      {/* Background Glow */}

      <div className="absolute -z-10 top-1/2 left-1/2
                      -translate-x-1/2 -translate-y-1/2
                      w-80 h-80 md:w-150 md:h-100
                      bg-indigo-200/40 blur-[100px]
                      rounded-full pointer-events-none"
      />

      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >

        <span className="text-xs font-semibold
                         tracking-widest text-indigo-600
                         uppercase">
          Behind LeadOS
        </span>

        <h2 className="mt-4 text-3xl md:text-5xl
                       font-bold tracking-tight
                       text-slate-900">

          Meet the{" "}

          <span className="bg-linear-to-r
                           from-indigo-600 to-blue-600
                           bg-clip-text text-transparent">
            Founder.
          </span>

        </h2>

        <p className="mt-4 text-sm md:text-base
                      text-slate-600">

          Driven by technology. Inspired by innovation.

        </p>

      </motion.div>


      {/* Founder Card */}

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-xl mx-auto
                   bg-white/60 backdrop-blur-2xl
                   border border-white
                   rounded-3xl p-8 md:p-12
                   shadow-xl shadow-indigo-200/40
                   text-center"
      >

        {/* Founder Avatar */}

        <div className="w-28 h-28 mx-auto
                        rounded-full
                        bg-linear-to-br
                        from-indigo-100 to-blue-100
                        border-4 border-white
                        shadow-lg shadow-indigo-200/50
                        flex items-center justify-center">

          <span className="text-3xl font-bold
                           text-indigo-600">
            PT
          </span>

        </div>


        {/* Founder Details */}

        <h3 className="mt-6 text-2xl md:text-3xl
                       font-bold text-slate-900">

          {founder.name}

        </h3>

        <p className="mt-2 text-sm font-semibold
                      text-indigo-600">

          {founder.role}

        </p>

        <p className="mt-5 text-sm md:text-base
                      text-slate-600 leading-relaxed">

          Building intelligent digital solutions that
          simplify business operations through technology,
          artificial intelligence and automation.

        </p>


        {/* Social Media Icons */}

        <div className="mt-8 pt-6
                        border-t border-slate-200
                        flex items-center justify-center
                        gap-4">

          {socialLinks.map((item) => {

            const Icon = item.icon;

            return (

              <motion.a
                key={item.name}
                href={item.href || undefined}
                target={
                  item.name !== "Email" && item.href
                    ? "_blank"
                    : undefined
                }
                rel="noopener noreferrer"
                aria-label={item.name}
                aria-disabled={!item.href}
                title={item.name}
                whileHover={item.href ? { y: -5, scale: 1.1 } : {}}
                whileTap={item.href ? { scale: 0.95 } : {}}

                className={`
                  w-12 h-12 rounded-xl
                  flex items-center justify-center
                  transition-colors duration-300
                  ${item.href ? "cursor-pointer" : "opacity-50 cursor-default"}
                  ${item.style}
                `}
              >

                <Icon size={23} />

              </motion.a>

            );

          })}

        </div>

      </motion.div>

    </section>
  );
}

export default Founder;