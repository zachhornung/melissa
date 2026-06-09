import { Home, Bed, Wifi, Car, Star, ExternalLink } from "lucide-react";

const HOUSING = [
  {
    id: 1,
    city: "Lisbon, Portugal",
    type: "Furnished Studio",
    price: "$1,400/mo",
    amenities: ["Fast WiFi", "Workspace", "Laundry", "Utilities Incl."],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&h=400&fit=crop&auto=format",
    provider: "Flatio",
    badge: "Nomad Hotspot",
  },
  {
    id: 2,
    city: "Mexico City, MX",
    type: "1BR Apartment",
    price: "$1,150/mo",
    amenities: ["Rooftop", "Coworking", "WiFi", "Pet Friendly"],
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568849676085-51415703900f?w=600&h=400&fit=crop&auto=format",
    provider: "Blueground",
    badge: "Roma Norte",
  },
  {
    id: 3,
    city: "Canggu, Bali",
    type: "Villa + Pool",
    price: "$1,650/mo",
    amenities: ["Fiber WiFi", "Pool", "Scooter", "Cleaning"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582610116397-edb318620f90?w=600&h=400&fit=crop&auto=format",
    provider: "NomadX",
    badge: "Beach + Coworking",
  },
];

const PROVIDERS = [
  {
    name: "Flatio",
    desc: "Mid-stay rentals across Europe with no deposits and nomad-friendly contracts.",
    badge: "Top Pick",
    link: "#",
  },
  {
    name: "Blueground",
    desc: "Move-in ready furnished apartments in 40+ global cities. Monthly leases.",
    badge: "Flexible",
    link: "#",
  },
  {
    name: "Outsite",
    desc: "Co-living homes in 30+ destinations built for remote workers and creators.",
    badge: "Community",
    link: "#",
  },
  {
    name: "Selina",
    desc: "Hotel-meets-coliving with built-in coworking. Stay a night or a season.",
    badge: "Coworking Onsite",
    link: "#",
  },
];

export function HousingSection() {
  return (
    <section className="py-20 bg-[#f5efe4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Accommodations
          </p>
          <h2
            className="text-[#3d3328] mb-4"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Long Stays in the
            <br />
            <span className="italic">World's Best Cities</span>
          </h2>
          <p className="text-[#7a6a55] max-w-xl mx-auto">
            Furnished apartments, co-living homes, and nomad-ready rentals —
            booked by the month, vetted for fast WiFi and a real workspace.
          </p>
        </div>

        {/* Featured listings */}
        <div className="grid sm:grid-cols-3 gap-6 mb-14">
          {HOUSING.map((h) => (
            <a
              key={h.id}
              href="#"
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={h.image}
                  alt={h.city}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3d3328]/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs bg-[#c4a35a] text-[#3d3328] px-2.5 py-1 rounded-full font-semibold">
                    {h.badge}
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
                      {h.city}
                    </h3>
                    <p className="text-sm text-[#7a6a55]">{h.type}</p>
                  </div>
                  <div
                    className="text-[#3d3328] text-right"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                  >
                    {h.price}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
                  {h.amenities.map((a) => (
                    <span key={a} className="text-xs bg-[#e8dec8] text-[#7a6a55] px-2 py-0.5 rounded-full">
                      {a}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-[#7a6a55] pt-3 border-t border-gray-100">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {h.rating} · {h.provider}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Provider comparison */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8">
          <h3
            className="text-[#3d3328] mb-6"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 700 }}
          >
            Our Recommended Booking Partners
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROVIDERS.map((p) => (
              <a
                key={p.name}
                href={p.link}
                className="p-5 rounded-xl border border-gray-100 hover:border-[#a8714f]/40 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Home className="w-4 h-4 text-[#a8714f]" />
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
