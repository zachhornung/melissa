import { useState } from "react";
import { Menu, X, MapPin, ChevronDown } from "lucide-react";
import { Link } from "react-router";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems = [
    {
      label: "Accommodations",
      link: "/accommodations",
      dropdown: null,
    },
    {
      label: "Insurance & Visas",
      link: "/insurance-visas",
      dropdown: null,
    },
    {
      label: "Experiences",
      link: "/experiences",
      dropdown: [
        { label: "Self-Guided Tours", link: "/experiences/self-guided" },
        { label: "Group Tours", link: "/experiences/group-tours" },
        { label: "Last-Minute Deals", link: "/experiences/last-minute" },
      ],
    },
    {
      label: "Work Setup",
      link: "#",
      dropdown: [
        { label: "Coworking", link: "/work-setup/coworking" },
        { label: "Packing Essentials", link: "/work-setup/packing" },
        { label: "Booking & Budgeting Tools", link: "/work-setup/booking-tools" },
        { label: "Remote Work Itineraries", link: "/work-setup/itineraries" },
      ],
    },
    { label: "About", link: "/about", dropdown: null },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#3d3328]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#a8714f] flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#3d3328]" strokeWidth={2.5} />
            </div>
            <span
              className="text-white tracking-tight"
              style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem" }}
            >
              Nomad
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <button className="flex items-center gap-1 px-4 py-2 text-white/80 hover:text-white transition-colors text-sm">
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
                  </button>
                ) : (
                  <Link
                    to={item.link}
                    className="flex items-center gap-1 px-4 py-2 text-white/80 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                )}

                {item.dropdown && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-2xl border border-gray-100 py-2 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.link}
                        className="block px-4 py-2 text-sm text-[#3d3328] hover:bg-[#ede4d1] hover:text-[#a8714f] transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/about#contact" className="text-sm text-white/70 hover:text-white transition-colors">
              Contact
            </Link>
            <Link
              to="/"
              className="px-4 py-2 bg-[#a8714f] text-[#3d3328] rounded-lg text-sm font-semibold hover:bg-[#b9825d] transition-colors"
            >
              Explore Jobs
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#3d3328] border-t border-white/10 px-4 pb-4">
          {navItems.map((item) => (
            <div key={item.label}>
              {item.dropdown ? (
                <>
                  <button
                    className="w-full text-left py-3 text-white/80 text-sm border-b border-white/5"
                    onClick={() =>
                      setActiveDropdown(activeDropdown === item.label ? null : item.label)
                    }
                  >
                    {item.label}
                  </button>
                  {activeDropdown === item.label && (
                    <div className="pl-4 pb-2">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.link}
                          className="block py-2 text-sm text-[#a8714f]"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.link}
                  className="block py-3 text-white/80 text-sm border-b border-white/5"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
          <Link
            to="/"
            className="block mt-4 w-full text-center px-4 py-2.5 bg-[#a8714f] text-[#3d3328] rounded-lg text-sm font-semibold"
            onClick={() => setMobileOpen(false)}
          >
            Explore Jobs
          </Link>
        </div>
      )}
    </header>
  );
}
