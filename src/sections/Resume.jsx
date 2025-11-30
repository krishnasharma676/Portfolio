import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Resume = () => {
  return (
    <section
      id="resume"
      className="relative w-full min-h-screen bg-[#03050b] text-gray-100 overflow-hidden"
    >
      {/* Background glows - same vibe as Home / About */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-0 w-64 h-64 bg-blue-600/30 blur-[110px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/25 blur-[130px]" />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-20 lg:pb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {/* Header */}
        <motion.div variants={fadeInUp} className="text-center mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="inline-block h-[2px] w-10 bg-white/60" />
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white/60">
              Resume
            </p>
            <span className="inline-block h-[2px] w-10 bg-white/60" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Experience &amp; Background
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            Front-End Developer with{" "}
            <span className="text-blue-300 font-medium">2+ years</span> of
            experience building modern, responsive, API-driven apps using{" "}
            <span className="text-blue-300 font-medium">
              React, JavaScript, HTML, CSS, Tailwind &amp; Bootstrap
            </span>
            .
          </p>
        </motion.div>

        {/* Main content card */}
        <motion.div
          variants={fadeInUp}
          className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid gap-10 lg:gap-14 md:grid-cols-2">
            {/* LEFT SIDE */}
            <div className="space-y-10">
              {/* FREELANCE PROJECTS */}
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                  Freelance Projects
                </h3>
                <div className="relative pl-5 sm:pl-6 space-y-5">
                  <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-blue-400 via-blue-500 to-transparent rounded-full" />

                  {/* TheSolarHome */}
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1">
                      TheSolarHome (Full-Stack Project)
                    </h4>
                    <p className="text-sm sm:text-base text-white/75">
                      Complete solar solutions platform with dashboards,
                      calculators, forms, and backend API system.
                    </p>
                  </div>

                  {/* LoadMitra */}
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1">
                      LoadMitra (Frontend Only)
                    </h4>
                    <p className="text-sm sm:text-base text-white/75">
                      Transport &amp; load-booking UI for connecting trucks and
                      customers. Fully responsive frontend built in React.
                    </p>
                  </div>

                  {/* BharatiFreelimbs */}
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1">
                      BharatiFreelimbs (NGO Website) – Full-Stack
                    </h4>
                    <p className="text-sm sm:text-base text-white/75">
                      Donation-based NGO website with admin controls and
                      volunteer system. Built full-stack with a modern,
                      accessible UI.
                    </p>
                  </div>
                </div>
              </div>

              {/* EDUCATION */}
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                  Education
                </h3>
                <div className="relative pl-5 sm:pl-6">
                  <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-blue-400 via-blue-500 to-transparent rounded-full" />
                  <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1">
                    Bachelor of Computer Applications (BCA)
                  </h4>
                  <p className="text-sm text-white/75">
                    Indira Gandhi National Open University
                  </p>
                  <p className="text-[11px] sm:text-xs text-white/55 mt-1">
                    Dec 2018 – June 2023
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-10">
              {/* PROFESSIONAL EXPERIENCE */}
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                  Professional Experience
                </h3>
                <div className="relative pl-5 sm:pl-6 mb-8">
                  <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-blue-400 via-blue-500 to-transparent rounded-full" />
                  <h4 className="text-base sm:text-lg font-semibold text-blue-400 mb-1">
                    Front-End Developer – Letzpay Solutions Pvt Ltd
                  </h4>
                  <p className="text-[11px] sm:text-xs text-white/60 mb-2">
                    Aug 2023 – Present · Delhi
                  </p>
                  <ul className="mt-3 space-y-1 text-sm sm:text-base text-white/75 list-disc list-inside">
                    <li>
                      Built responsive UI screens using React, HTML, CSS,
                      JavaScript.
                    </li>
                    <li>
                      Integrated REST APIs and handled dynamic data rendering.
                    </li>
                    <li>
                      Worked with Node.js, Express, MongoDB, MySQL & Java teams.
                    </li>
                    <li>
                      Optimized website performance and optimized
                      images.
                    </li>
                    <li>
                      Created reusable UI components (tooltips, popups, modals).
                    </li>
                    <li>
                      Wrote clean, reusable code with custom hooks & shared
                      utilities.
                    </li>
                    <li>
                      Debugged complex UI issues and improved performance.
                    </li>
                    <li>
                      Reviewed interns’ code and provided technical guidance.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* DOWNLOAD BUTTON */}
          <div className="mt-10 sm:mt-12 text-center">
            <a
              href="/resume/KrishnaSharma.pdf"
              download
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-blue-600 text-white text-sm sm:text-base font-semibold hover:bg-blue-500 transition shadow-lg shadow-blue-600/30 border border-blue-400/60"
            >
              <FaDownload className="text-sm" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Resume;
