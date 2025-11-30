import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative w-full min-h-screen bg-[#03050b] text-gray-100 overflow-hidden"
    >
      {/* Background glows - same vibe as Home / About / Resume / Portfolio */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 left-0 w-64 h-64 bg-blue-600/30 blur-[110px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/25 blur-[130px]" />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-20"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
      >
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="inline-block h-[2px] w-10 bg-white/60" />
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white/60">
              Contact
            </p>
            <span className="inline-block h-[2px] w-10 bg-white/60" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, need help with a frontend build, or just want
            to say hi? Drop a message and I&apos;ll get back to you soon.
          </p>
        </div>

        {/* Layout */}
        <div className="grid gap-8 md:grid-cols-[0.9fr,1.4fr]">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 lg:p-8 shadow-2xl backdrop-blur-xl"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
              Contact Details
            </h3>
            <p className="text-sm sm:text-base text-white/70 mb-6">
              I&apos;m open to freelance projects, full-time roles, or
              collaborations on interesting ideas.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-full bg-blue-500/20 border border-blue-400/50 flex items-center justify-center text-blue-300 text-xl group-hover:scale-110 transition-transform duration-300">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Call Me
                  </h4>
                  <p className="text-sm text-white/70">+91 7838816976</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-full bg-blue-500/20 border border-blue-400/50 flex items-center justify-center text-blue-300 text-xl group-hover:scale-110 transition-transform duration-300">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Email Me
                  </h4>
                  <p className="text-sm text-white/70">
                    kkrishna6sharma@gmail.com
                  </p>
                </div>
              </div>

              <div className="mt-6 text-xs sm:text-sm text-white/55">
                Prefer email with a short brief about your project, timelines,
                and any reference links. I&apos;ll respond with next steps.
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-7 lg:p-8 shadow-2xl backdrop-blur-xl"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs sm:text-sm font-medium text-white/70 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm sm:text-base text-gray-100 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs sm:text-sm font-medium text-white/70 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm sm:text-base text-gray-100 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs sm:text-sm font-medium text-white/70 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="What is this about?"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm sm:text-base text-gray-100 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs sm:text-sm font-medium text-white/70 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell me a bit about your project or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm sm:text-base text-gray-100 placeholder-white/40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70 transition-all"
                />
              </div>

              <div className="pt-2 text-right">
                <button className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-blue-600 text-white text-sm sm:text-base font-semibold hover:bg-blue-500 transition-colors duration-300 shadow-lg shadow-blue-600/30 border border-blue-400/60">
                  Send Message
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
