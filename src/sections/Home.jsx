import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";
import selfImage from "../assets/self.png";
import { useState, useEffect } from "react";

const Home = () => {
  const whoAmI = ["Frontend Developer", "Full Stack Developer", "Web Developer", "Freelancer"];

  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % whoAmI.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full text-gray-100 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${selfImage})`,
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay like about section tone */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#03050b]/80 via-[#02030a]/80 to-[#03050b]/80" />

      {/* Glow accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-10 w-64 h-64 bg-blue-600/35 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/25 blur-[140px]" />
      </div>

      {/* Main content */}
      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 pb-20 lg:pt-10 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr,1fr] items-center">
          {/* LEFT: Text section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="space-y-8"
          >
            {/* Small label */}
            <div className="flex items-center gap-3">
              <span className="inline-block h-[2px] w-10 bg-white/60" />
              <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white/60">
                Portfolio
              </p>
            </div>

            {/* Name + main headline */}
            <div className="space-y-3">
              <p className="text-sm text-blue-400 uppercase tracking-[0.35em]">
                Krishna Sharma
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                Crafting{" "}
                <span className="text-blue-400">clean, modern</span> web
                experiences.
              </h1>
            </div>

            {/* Animated role chip + short line */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                  I&apos;m a
                </span>
                <motion.span
                  key={whoAmI[currentWord]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-sm sm:text-base font-medium text-blue-300"
                >
                  {whoAmI[currentWord]}
                </motion.span>
              </div>

              <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
                I build modern web applications — handling both frontend and backend.
                I’ve completed multiple freelance projects and I’m also working
                professionally, crafting smooth, high-performance digital experiences.
              </p>

            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="px-6 py-3 rounded-full bg-blue-600 text-white text-sm sm:text-base font-medium hover:bg-blue-500 transition shadow-lg shadow-blue-600/30"
              >
                View Profile
              </a>
              <a
              href="#portfolio"
               className="px-6 py-3 rounded-full border border-white/20 text-sm sm:text-base text-white/80 hover:bg-white/10 transition">
                View Projects
              </a>
            </div>

            {/* Quick stats row */}
            <div className="flex flex-wrap gap-8 text-sm text-white/70">
              <div>
                <p className="text-2xl font-semibold text-white">2+</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">10+</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Projects Delivered
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">100%</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  Focus on UI
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Floating card + socials */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.1 }}
            className="relative"
          >
            {/* Glow ring */}
            <div className="absolute -top-10 -right-8 w-40 h-40 rounded-full border border-blue-500/40 blur-[1px]" />
            <div className="absolute bottom-[-50px] left-[-40px] w-48 h-48 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                    Currently
                  </p>
                  <p className="text-sm font-medium text-white mt-1">
                    Software Engineer @{" "}
                    <span className="text-blue-400">Frontend</span>
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-[11px] uppercase tracking-[0.2em] text-blue-200 border border-blue-400/40">
                  Open to Work
                </span>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Mini tagline */}
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Focus Areas
                </p>
                <p className="text-sm text-white/75">
                  html · css · JavaScript · React · node js · mongo · sql · tailwind · bootstrap · express js
                </p>
              </div>

              {/* Social icons */}
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Connect
                </p>
                <div className="flex items-center gap-4 text-xl sm:text-2xl">
                  {[
                    { icon: FaInstagram, link: "https://www.instagram.com/krishna_4life?igsh=bHV1ajgxNXNtM2o4" },
                    { icon: FaLinkedin, link: "https://linkedin.com/in/kkrishna-sharma" },
                    { icon: FaGithub, link: "https://github.com/krishnasharma676" },
                  ].map(({ icon: Icon, link }, index) => (
                    <motion.a
                      key={index}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-blue-400 hover:border-blue-400/80 bg-white/5 hover:bg-white/10 transition"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
