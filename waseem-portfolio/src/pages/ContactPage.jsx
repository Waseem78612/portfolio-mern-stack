import { portfolioData } from "../data/portfolioData";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const GhIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.911 1.233 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function ContactPage() {
  const { email, github, location } = portfolioData;

  return (
    <div className="page-wrapper">
      <div className="orb w-64 h-64 sm:w-96 sm:h-96 bg-purple-950/25 top-[-6rem] right-[-6rem]" />
      <div className="orb w-56 h-56 sm:w-80 sm:h-80 bg-indigo-950/20 bottom-[-4rem] left-[-4rem]" />

      <Navbar />

      <div className="page-content py-10 sm:py-14 md:py-20">
        <div className="max-w-2xl mx-auto w-full"
          style={{ animation: "fadeUp 0.5s cubic-bezier(0.4,0,0.2,1) both" }}>

          {/* Heading */}
          <p className="section-label text-center">Contact</p>
          <h1 className="section-title text-center mb-3 sm:mb-4">Let's Work Together</h1>
          <p className="text-gray-400 text-center text-xs sm:text-sm md:text-base mb-8 sm:mb-10 leading-relaxed max-w-md mx-auto">
            Open to freelance projects, full-time roles, and interesting collaborations.
            Drop me a line — I reply fast!
          </p>

          {/* Contact cards — stack on mobile, side-by-side on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">

            {/* Email */}
            <a href={`mailto:${email}`}
              className="glass-card glow-border p-4 sm:p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-accent-glow border border-accent/30 flex items-center justify-center text-xl sm:text-2xl shrink-0">
                ✉️
              </div>
              <div className="min-w-0">
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">Email</p>
                <p className="text-white font-medium text-xs sm:text-sm break-all group-hover:text-accent-light transition-colors">
                  {email}
                </p>
              </div>
              <span className="text-accent-light text-xs font-medium">Send an email →</span>
            </a>

            {/* GitHub */}
            <a href={github} target="_blank" rel="noopener noreferrer"
              className="glass-card p-4 sm:p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-border flex items-center justify-center text-gray-400 shrink-0">
                <GhIcon size={20} />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">GitHub</p>
                <p className="text-white font-medium text-xs sm:text-sm group-hover:text-accent-light transition-colors">
                  @Waseem78612
                </p>
              </div>
              <span className="text-gray-400 text-xs font-medium group-hover:text-gray-200 transition-colors">View profile →</span>
            </a>
          </div>

          {/* Location — always full width */}
          <div className="glass-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-950/50 border border-green-800/30 flex items-center justify-center text-base sm:text-lg shrink-0">
              📍
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">Location</p>
              <p className="text-white font-medium text-xs sm:text-sm">{location}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-green-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
              Available for work
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
}
