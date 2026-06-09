import { MapPin, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

const LINKS = {
  "Find Work": ["Remote Jobs", "Engineering", "Design & Creative", "Marketing", "Salary Calculator"],
  "Live & Work": ["Accommodations", "Coworking Spaces", "Insurance", "Tours & Experiences", "Community"],
  "Gear & Tools": ["Travel Gear", "Tech & Devices", "Bags & Luggage", "Home Office", "Wellness"],
  "Company": ["About Nomad", "Affiliate Program", "Advertise With Us", "Press", "Contact"],
};

const SOCIAL = [
  { icon: <Twitter className="w-4 h-4" />, href: "#", label: "Twitter" },
  { icon: <Instagram className="w-4 h-4" />, href: "#", label: "Instagram" },
  { icon: <Youtube className="w-4 h-4" />, href: "#", label: "YouTube" },
  { icon: <Linkedin className="w-4 h-4" />, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-[#2a2218] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        {/* Top: logo + links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#a8714f] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[#3d3328]" strokeWidth={2.5} />
              </div>
              <span
                className="text-white"
                style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem" }}
              >
                Nomad
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              The #1 resource for remote workers and digital nomads building a life on the move.
            </p>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/5 hover:bg-[#a8714f]/20 border border-white/10 rounded-lg flex items-center justify-center text-white/60 hover:text-[#a8714f] transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white/90 text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-display)" }}>
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/50 text-sm hover:text-[#a8714f] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Affiliate disclosure */}
        <div className="bg-white/3 border border-white/8 rounded-xl p-4 mb-8">
          <p className="text-white/40 text-xs leading-relaxed">
            <strong className="text-white/60">Affiliate Disclosure:</strong> Nomad participates in affiliate
            advertising programs. When you click links and make purchases, we may earn a commission at no
            additional cost to you. These commissions help us provide free content and resources to remote workers and nomads.
            We only recommend products we genuinely believe in.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/8">
          <p className="text-white/30 text-xs">
            © 2026 Nomad. All rights reserved. Independent affiliate resource — not a recruiter or staffing agency.
          </p>
          <div className="flex gap-5 text-xs text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
