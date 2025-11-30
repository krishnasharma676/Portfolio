import { FaHome, FaUser, FaClipboardList, FaBriefcase, FaEnvelope } from "react-icons/fa";

const navItems = [
  { id: 1, icon: <FaHome />, label: "Home", href: "#home" },
  { id: 2, icon: <FaUser />, label: "About", href: "#about" },
  { id: 3, icon: <FaClipboardList />, label: "Resume", href: "#resume" },
  { id: 4, icon: <FaBriefcase />, label: "Portfolio", href: "#portfolio" },
  { id: 5, icon: <FaEnvelope />, label: "Contact", href: "#contact" },
];

const Navbar = ({ active, setActive }) => {
  return (
    <div
      className="
        fixed top-1/2 -translate-y-1/2
        right-6
        flex flex-col items-end gap-4
        z-50
      "
    >
      {navItems.map((item) => {
        const isActive = active === item.id;

        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setActive(item.id)}
            className={`
              flex items-center gap-4 rounded-full border
              backdrop-blur-xl transition-all duration-500
              hover:scale-[1.05]
              ${
                isActive
                  ? "px-5 py-3 bg-blue-600/80 border-blue-400/70 text-white shadow-xl shadow-blue-600/40"
                  : "px-3 py-3 bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:border-blue-400/30 hover:text-blue-200"
              }
            `}
            style={{
              transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)", // smooth spring-y feel
            }}
          >
            {/* Icon */}
            <div
              className={`
                transition-all duration-500
                ${isActive ? "text-[26px]" : "text-[20px]"}
              `}
            >
              {item.icon}
            </div>

            {/* Label (only active pe show) */}
            {isActive && (
              <span className="text-base font-medium whitespace-nowrap transition-opacity duration-500">
                {item.label}
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
};

export default Navbar;
