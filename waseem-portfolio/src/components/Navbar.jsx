import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { portfolioData } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "Home",     to: "/home"     },
  { label: "About",    to: "/about"    },
  { label: "Skills",   to: "/skills"   },
  { label: "Projects", to: "/projects" },
  { label: "Contact",  to: "/contact"  },
];

const GhIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

function NavLink({ to, label, pathname, mobile = false }) {
  const isActive = pathname === to;
  return (
    <Link to={to}
      className={`${mobile ? "text-xs" : "text-sm"} font-medium px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 ${
        isActive
          ? "bg-accent-glow text-accent-light border border-accent/30"
          : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}>
      {label}
    </Link>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { pathname }     = useLocation();
  const navigate         = useNavigate();
  const { github }       = portfolioData;

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">

      {/* Main row */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center justify-between gap-3">

        {/* Logo → /home */}
        <Link to="/home"
          className="font-display text-lg sm:text-xl font-bold text-white hover:text-accent-light transition-colors shrink-0">
          WS<span className="text-accent">.</span>
        </Link>

        {/* Desktop nav — hidden on mobile */}
        <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink key={to} to={to} label={label} pathname={pathname} />
          ))}
          <span className="mx-1 sm:mx-2 text-border select-none text-xs">|</span>
          <a href={github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200">
            <GhIcon /> GitHub
          </a>
        </div>

        {/* Right: greeting + logout */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="hidden sm:block text-xs text-gray-500 truncate max-w-[120px] lg:max-w-none">
            Hey, <span className="text-accent-light font-medium">{user?.username || "there"}</span> 👋
          </span>
          <button onClick={handleLogout}
            className="text-xs font-medium text-gray-400 hover:text-red-400 border border-border hover:border-red-800/50 px-2.5 sm:px-3 py-1.5 rounded-lg transition-all whitespace-nowrap">
            Logout
          </button>
        </div>
      </div>

      {/* Mobile nav — scrollable row, shown only on mobile */}
      <div className="md:hidden flex items-center gap-1 px-4 pb-2.5 overflow-x-auto scrollbar-none">
        {NAV_LINKS.map(({ label, to }) => (
          <NavLink key={to} to={to} label={label} pathname={pathname} mobile />
        ))}
        <span className="mx-1 text-border select-none text-xs shrink-0">|</span>
        <a href={github} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0 text-gray-400 hover:text-white transition-colors">
          <GhIcon /> GitHub
        </a>
      </div>
    </nav>
  );
}
