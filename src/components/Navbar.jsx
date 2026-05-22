import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 lg:px-12 py-4 bg-[#07131a] sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <svg className="h-9 w-9 flex-shrink-0" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" stroke="#ffffff" fill="none" strokeWidth="8" strokeLinejoin="round" />
          <text x="50" y="62" textAnchor="middle" fontSize="46" fontWeight="900" fill="#ffffff" fontFamily="Montserrat, Poppins, sans-serif">s</text>
        </svg>
        <span className="text-[28px] font-black text-white tracking-tighter" style={{ letterSpacing: '-0.03em' }}>sklassics</span>
      </Link>

      {/* Menu */}
      <div className="hidden xl:flex lg:flex md:flex items-center gap-4 lg:gap-6">
        {[
          ['/', 'Home'],
          ['/aiprojects', 'AI Projects'],
          ['/ourworks', 'Our Works'],
          ['/webdesigns', 'Web Designs'],
          ['/tutor', 'Tutor'],
          ['/workshops', 'Workshops'],
          ['/lms', 'LMS'],
          ['/wedding', 'Wedding'],
          ['/profiles', 'Profiles'],
          ['/about', 'About Us'],
          ['/contact', 'Contact'],
        ].map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `text-sm whitespace-nowrap duration-200 ${
                isActive
                  ? 'text-white font-bold border-b-2 border-red-500 pb-1'
                  : 'text-slate-300 font-medium hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

      {/* Button */}
      <Link to="/contact" className="hidden md:inline-flex items-center justify-center bg-[#ef353c] hover:bg-[#d62d33] text-white px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors">
        Get Started
      </Link>
    </nav>
  );
}

export default Navbar;