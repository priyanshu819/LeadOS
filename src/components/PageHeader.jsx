import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { HiChevronRight } from "react-icons/hi";

function PageHeader({
  badge,
  title,
  highlight,
  description,
  breadcrumb
}) {

  return (

    <section className="relative isolate overflow-hidden
                        bg-linear-to-b from-indigo-50 to-white
                        px-4 md:px-8 pt-8 pb-16 md:pb-24">

      {/* Background Glow */}

      <div className="absolute -z-20 top-0 left-1/2
                      -translate-x-1/2 w-80 h-80
                      md:w-160 md:h-100
                      bg-indigo-300/30 blur-[100px]
                      rounded-full pointer-events-none"
      />

      {/* Grid Background */}

      <div
        className="absolute inset-0 -z-10
                   pointer-events-none"

        style={{
          backgroundImage: `
            linear-gradient(to right,
              rgba(99,102,241,0.10) 1px,
              transparent 1px),
            linear-gradient(to bottom,
              rgba(99,102,241,0.10) 1px,
              transparent 1px)
          `,
          backgroundSize: "40px 40px",
          maskImage: "linear-gradient(to bottom, black, transparent)"
        }}
      />


      {/* Breadcrumb */}

      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto flex items-center
                   gap-2 text-sm text-slate-500"
      >

        <Link
          to="/"
          className="hover:text-indigo-600 transition-colors"
        >
          Home
        </Link>

        <HiChevronRight />

        <span
          aria-current="page"
          className="text-indigo-600 font-medium"
        >
          {breadcrumb}
        </span>

      </nav>


      {/* Page Content */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}

        className="max-w-4xl mx-auto
                   text-center mt-12 md:mt-16"
      >

        <span className="inline-flex items-center
                         px-4 py-2 rounded-full
                         bg-white/60 backdrop-blur-xl
                         border border-indigo-200
                         text-indigo-600 text-xs
                         font-semibold shadow-sm">

          ✦ {badge}

        </span>

        <h1 className="mt-6 text-4xl md:text-6xl
                       font-bold tracking-tight
                       text-slate-900 leading-tight">

          {title}{" "}

          <span className="bg-linear-to-r
                           from-indigo-600 to-blue-600
                           bg-clip-text text-transparent">

            {highlight}

          </span>

        </h1>

        <p className="max-w-2xl mx-auto mt-6
                      text-sm md:text-lg
                      text-slate-600 leading-relaxed">

          {description}

        </p>

      </motion.div>

    </section>

  );
}

export default PageHeader;