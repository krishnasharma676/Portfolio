import { motion } from "framer-motion";
import thesolarhome from "../assets/solarhome.png";
import loadmitra from "../assets/loadmitra.png";
import xshack from "../assets/xshack.png";

const Portfolio = () => {
  const freelanceProjects = [
    {
      id: 1,
      title: "TheSolarHome",
      category: "Full-Stack · React · Node.js · MongoDB",
      description:
        "Solar solutions platform with dashboard, calculators, and lead flow.",
      image: thesolarhome,
      link: "https://full-stack-home-solar.vercel.app/",
    },
    {
      id: 4,
      title: "LoadMitra",
      category: "Frontend · React",
      description:
        "Responsive transport & load-booking UI to connect trucks and customers.",
      image: loadmitra,
      link: "https://road-mitra.vercel.app/",
    },
  ];

  const selfProjects = [
    {
      id: 1,
      title: "Xshack Project",
      category: "UI · React · GSAP · Tailwind",
      description:
        "Custom dashboard with animations, tables, and charts for analytics.",
      image: xshack,
      link: "https://xshack-del9.vercel.app/",
    },
  ];

  const ProjectGrid = ({ title, projects }) => (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl sm:text-2xl font-semibold text-white">
          {title}
        </h3>
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/50">
          {projects.length} projects
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <motion.a
            key={project.id}
            href={project.link || "#"}
            target={project.link ? "_blank" : "_self"}
            rel="noreferrer"
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-lg transition-all"
          >
            {/* Fixed height card: image + overlay inside */}
            <div className="relative h-52 sm:h-56 overflow-hidden">
              {/* IMAGE */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />

              {/* DARK GRADIENT + CONTENT OVERLAY (SWIPE UP) */}
              <div
                className="
                  absolute inset-0
                  bg-gradient-to-t from-[#020617ee] via-[#000000dd] to-transparent
                  flex flex-col justify-end
                  p-4 sm:p-5
                  translate-y-full group-hover:translate-y-0
                  transition-transform duration-500 ease-out
                "
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-blue-300 mb-1.5">
                  {project.category}
                </p>
                <h4 className="text-base sm:text-lg font-semibold text-white mb-1">
                  {project.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/75 line-clamp-2">
                  {project.description}
                </p>

                <div className="mt-3 flex items-center justify-between text-[11px] text-blue-300">
                  <span className="uppercase tracking-[0.2em]">
                    View Project
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    ↗
                  </span>
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="portfolio"
      className="relative w-full min-h-screen bg-[#03050b] text-gray-100 overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-0 w-64 h-64 bg-blue-600/30 blur-[110px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/25 blur-[130px]" />
      </div>

      <motion.div
        className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14"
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
              Projects
            </p>
            <span className="inline-block h-[2px] w-10 bg-white/60" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            Selected Work
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            A mix of freelance work and self projects — focused on{" "}
            <span className="text-blue-300 font-medium">clean UI, smooth UX</span>{" "}
            and practical, production-ready web experiences.
          </p>
        </div>

        <ProjectGrid title="Freelance Projects" projects={freelanceProjects} />
        <ProjectGrid title="My Self Projects" projects={selfProjects} />
      </motion.div>
    </section>
  );
};

export default Portfolio;
