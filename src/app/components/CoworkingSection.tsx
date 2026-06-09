import { Wifi, Coffee, Users, MapPin, Star, ExternalLink } from "lucide-react";

const SPACES = [
  {
    id: 1,
    name: "Outsite Canggu",
    city: "Bali, Indonesia",
    price: "$18/day",
    perks: ["Fiber 200Mbps", "Pool", "Co-living"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&auto=format",
    tag: "Top-Rated",
  },
  {
    id: 2,
    name: "Second Home Lisboa",
    city: "Lisbon, Portugal",
    price: "$25/day",
    perks: ["Garden Studio", "Phone Booths", "Events"],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=600&h=400&fit=crop&auto=format",
    tag: "Editor's Pick",
  },
  {
    id: 3,
    name: "Selina CoWork CDMX",
    city: "Mexico City, MX",
    price: "$15/day",
    perks: ["24/7 Access", "On-site Café", "Co-living"],
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&h=400&fit=crop&auto=format",
    tag: "Best Value",
  },
];

const PARTNERS = [
  { name: "Coworker.com", desc: "Search 19,000+ coworking spaces in 170 countries.", badge: "Largest Directory" },
  { name: "Croissant", desc: "One pass, hundreds of spaces. Pay by the hour.", badge: "Pay-As-You-Go" },
  { name: "Deskpass", desc: "Flexible monthly memberships across global cities.", badge: "Monthly Plans" },
  { name: "WeWork All Access", desc: "Drop in to any WeWork worldwide on a single membership.", badge: "Global Network" },
];

export function CoworkingSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Coworking
          </p>
          <h2
            className="text-[#3d3328] mb-4"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Find Your Next
            <br />
            <span className="italic">Favorite Desk</span>
          </h2>
          <p className="text-[#7a6a55] max-w-xl mx-auto">
            Fast WiFi, good coffee, and a community of remote workers — wherever you land.
            Day passes, monthly memberships, and co-living combos.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-14">
          {SPACES.map((s) => (
            <a
              key={s.id}
              href="#"
              className="bg-[#f5efe4] rounded-2xl overflow-hidden border border-[#3d3328]/10 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3d3328]/70 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs bg-[#c4a35a] text-[#3d3328] px-2.5 py-1 rounded-full font-semibold">
                    {s.tag}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3
                      className="text-[#3d3328]"
                      style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1rem" }}
                    >
                      {s.name}
                    </h3>
                    <p className="text-sm text-[#7a6a55] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {s.city}
                    </p>
                  </div>
                  <div
                    className="text-[#3d3328] text-right"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                  >
                    {s.price}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
                  {s.perks.map((p) => (
                    <span key={p} className="text-xs bg-[#e8dec8] text-[#7a6a55] px-2 py-0.5 rounded-full">
                      {p}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-[#7a6a55] pt-3 border-t border-[#3d3328]/10">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#c4a35a] text-[#c4a35a]" /> {s.rating}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="bg-[#f5efe4] rounded-3xl border border-[#3d3328]/10 p-8">
          <h3
            className="text-[#3d3328] mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}
          >
            Booking Partners
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PARTNERS.map((p) => (
              <a
                key={p.name}
                href="#"
                className="p-5 rounded-xl border border-[#3d3328]/10 bg-white hover:border-[#a8714f]/40 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Coffee className="w-4 h-4 text-[#a8714f]" />
                  <span className="text-xs bg-[#ede4d1] text-[#a8714f] px-2 py-0.5 rounded-full font-semibold">
                    {p.badge}
                  </span>
                </div>
                <h4
                  className="text-[#3d3328] mb-2 group-hover:text-[#a8714f] transition-colors"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                >
                  {p.name}
                </h4>
                <p className="text-[#7a6a55] text-xs leading-relaxed">{p.desc}</p>
                <div className="mt-3 text-[#a8714f] text-xs font-semibold flex items-center gap-1">
                  Visit Site <ExternalLink className="w-3 h-3" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
