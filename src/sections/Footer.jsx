import { 
  FaHome,
  FaNewspaper,
  FaInfoCircle,
  FaPhoneAlt,
  FaUsers,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaBriefcase,
  FaMapMarkerAlt,
} from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="relative w-full bg-[#03050b] text-gray-100 pt-20 pb-10 overflow-hidden border-t border-white/10">
      
      {/* Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 left-0 w-52 h-52 bg-blue-600/25 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        
        {/* Top Grid */}
        <div className="grid gap-10 md:grid-cols-3">

          {/* ABOUT ME */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">About Me</h3>
            <p className="text-sm text-white/70 leading-relaxed">
              I'm <span className="text-blue-300 font-medium">Krishna Sharma</span>, 
              a Front-End Developer focused on clean UI, smooth animations,
              and building modern web experiences using React, Tailwind & Motion.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-4">
              {[
                { icon: FaInstagram, link: "https://instagram.com" },
                { icon: FaLinkedin, link: "https://linkedin.com/in/kkrishna-sharma" },
                { icon: FaGithub, link: "https://github.com" },
                { icon: FaEnvelope, link: "mailto:Kkrishna6sharma@gmail.com" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-blue-300 hover:border-blue-400 hover:bg-white/10 transition"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* QUICK LINKS WITH ICONS */}
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm">
              {[
                { label: "Home", href: "#home", icon: FaHome },
                { label: "About Me", href: "#about", icon: FaInfoCircle },
                { label: "Resume", href: "#resume", icon: FaNewspaper },
                { label: "Projects", href: "#portfolio", icon: FaBriefcase },
                { label: "Contact", href: "#contact", icon: FaPhoneAlt },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-2 justify-center md:justify-start text-white/70 hover:text-blue-300 transition"
                  >
                    <Icon size={14} className="text-blue-300/80" />
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          {/* CONTACT INFO WITH ICONS */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Contact Info</h3>

            <div className="space-y-3 text-sm text-white/70">
              
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-blue-300 text-lg" />
                <span>
                  <span className="font-medium text-white">Email:</span>{" "}
                  Kkrishna6sharma@gmail.com
                </span>
              </p>

              <p className="flex items-center gap-3">
                <FaPhoneAlt className="text-blue-300 text-lg" />
                <span>
                  <span className="font-medium text-white">Phone:</span>{" "}
                  +91 7838816976
                </span>
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-300 text-lg" />
                <span>
                  <span className="font-medium text-white">Location:</span>{" "}
                  Delhi, India
                </span>
              </p>

            </div>

            <a
              href="#contact"
              className="inline-block mt-4 px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-500 transition shadow-lg shadow-blue-600/30"
            >
              Let’s Talk →
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 mb-6 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Bottom Text */}
        <p className="text-center text-xs sm:text-sm text-white/55">
          © 2025 — Designed & Built by{" "}
          <span className="text-blue-300 font-medium">Krishna Sharma</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
