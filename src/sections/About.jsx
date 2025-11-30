import { motion } from "framer-motion";
import { FaArrowDown, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import aboutImage from "../assets/hritik.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  const highlights = [
  "2+ years experience building responsive, API-driven web apps using React, JavaScript, HTML & CSS.",
  "Full-stack development with Node.js, Express, MongoDB & MySQL — from APIs to deployment.",
  "Built multi-user systems with admin panels, role-based access, authentication & secure workflows.",
  "Developed real production modules like DMT services, school management & dashboard analytics.",
  "Focus on clean code, optimization, performance tuning & scalable architecture.",
  "Delivered multiple freelance projects with modern UI, smooth UX and maintainable full-stack structure.",
];


  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-[#03050b] text-gray-100 overflow-hidden"
    >
      {/* Background glows (same vibe as Home) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-0 w-64 h-64 bg-blue-600/30 blur-[110px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/25 blur-[130px]" />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ staggerChildren: 0.25 }}
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr,1.4fr] items-center">
          {/* LEFT: Portrait / Image */}
          <motion.div
            variants={fadeInUp}
            className="relative flex items-center justify-center"
          >
            {/* Outer glow ring */}
            <div className="absolute -top-10 -left-6 w-40 h-40 rounded-full border border-blue-500/40 blur-[1px]" />
            <div className="absolute bottom-[-40px] right-[-30px] w-52 h-52 bg-blue-500/25 blur-3xl rounded-full" />

            <div className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[420px]">
              <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-[32px] backdrop-blur-xl shadow-2xl" />
              <img
                src={aboutImage}
                alt="Krishna Sharma"
                className="relative z-10 w-full h-full object-cover rounded-[32px]"
              />
              {/* Small accents */}
              <div className="absolute -top-5 -right-4 w-16 h-16 bg-blue-500/40 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-400/30 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* RIGHT: Content */}
          <motion.div variants={fadeInUp} className="space-y-7">
            {/* Label */}
            <div className="flex items-center gap-3">
              <span className="inline-block h-[2px] w-10 bg-white/60" />
              <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white/60">
                About
              </p>
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <p className="text-sm text-blue-400 uppercase tracking-[0.35em]">
                Krishna Sharma
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
                I build modern{" "}
                <span className="text-blue-400">web applications</span>{" "}
                from UI to APIs.
              </h2>
            </div>

            {/* Main text */}
            <p className="text-sm sm:text-base text-white/70 leading-relaxed max-w-xl">
              I&apos;m a front-end-leaning full-stack developer with over{" "}
              <span className="text-blue-300 font-medium">2 years</span> of
              experience creating responsive, accessible and efficient web
              applications. At{" "}
              <span className="text-blue-300 font-medium">Letzpay</span> and
              through freelance work, I work with React, JavaScript, HTML, CSS
              and Tailwind on the frontend, and Node.js, Express, MongoDB and
              MySQL on the backend — with a strong focus on API integration,
              performance and real-world product flows.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-white/75">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="mt-[6px] inline-block w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
