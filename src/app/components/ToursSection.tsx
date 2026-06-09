import { Compass, Clock, Users, Star, ExternalLink } from "lucide-react";

const TOURS = [
  {
    id: 1,
    title: "Sintra Day Trip from Lisbon",
    location: "Portugal",
    duration: "8 hours",
    group: "Small group · 12",
    price: "$59",
    rating: 4.9,
    reviews: 2840,
    image: "https://images.unsplash.com/photo-1558102822-da570eb113c0?w=600&h=400&fit=crop&auto=format",
    tag: "Top Seller",
  },
  {
    id: 2,
    title: "Ubud Rice Terraces & Temples",
    location: "Bali",
    duration: "Full day",
    group: "Private",
    price: "$78",
    rating: 4.8,
    reviews: 1620,
    image: "https://images.unsplash.com/photo-1604999333679-b86d54738315?w=600&h=400&fit=crop&auto=format",
    tag: "Editor's Pick",
  },
  {
    id: 3,
    title: "Teotihuacán Pyramids + Tequila",
    location: "Mexico",
    duration: "10 hours",
    group: "Small group · 10",
    price: "$92",
    rating: 4.9,
    reviews: 1980,
    image: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=600&h=400&fit=crop&auto=format",
    tag: "Bucket List",
  },
  {
    id: 4,
    title: "Sahara Overnight from Marrakech",
    location: "Morocco",
    duration: "3 days",
    group: "Small group · 8",
    price: "$245",
    rating: 4.8,
    reviews: 920,
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c5e2bb?w=600&h=400&fit=crop&auto=format",
    tag: "Multi-Day",
  },
];

const PARTNERS = [
  { name: "GetYourGuide", desc: "60,000+ activities in 7,500+ destinations.", badge: "Largest" },
  { name: "Viator", desc: "Skip-the-line tickets and tours backed by Tripadvisor.", badge: "Trusted" },
  { name: "Airbnb Experiences", desc: "Hosted by locals — cooking, art, hikes, music.", badge: "Local" },
];

export function ToursSection() {
  return (
    <section className="py-20 bg-[#f5efe4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Tours & Experiences
          </p>
          <h2
            className="text-[#3d3328] mb-4"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Make the Most of
            <br />
            <span className="italic">Every Stop</span>
          </h2>
          <p className="text-[#7a6a55] max-w-xl mx-auto">
            Day trips, multi-day adventures, and local experiences — the kind of weekend
            plans that make working remote actually feel remote.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {TOURS.map((t) => (
            <a
              key={t.id}
              href="#"
              className="bg-white rounded-2xl overflow-hidden border border-[#3d3328]/10 hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={t.image}
                  alt={t.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs bg-[#a8714f] text-white px-2.5 py-1 rounded-full font-semibold">
                    {t.tag}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#a8714f] font-semibold uppercase tracking-wide mb-1">
                  {t.location}
                </p>
                <h3
                  className="text-[#3d3328] mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1rem" }}
                >
                  {t.title}
                </h3>
                <div className="flex flex-wrap gap-3 text-xs text-[#7a6a55] mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {t.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {t.group}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#3d3328]/10">
                  <span className="flex items-center gap-1 text-xs text-[#7a6a55]">
                    <Star className="w-3.5 h-3.5 fill-[#c4a35a] text-[#c4a35a]" />
                    {t.rating} ({t.reviews.toLocaleString()})
                  </span>
                  <div
                    className="text-[#3d3328]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                  >
                    {t.price}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {PARTNERS.map((p) => (
            <a
              key={p.name}
              href="#"
              className="bg-white rounded-xl p-5 border border-[#3d3328]/10 hover:border-[#a8714f]/40 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-2 mb-3">
                <Compass className="w-4 h-4 text-[#a8714f]" />
                <span className="text-xs bg-[#ede4d1] text-[#a8714f] px-2 py-0.5 rounded-full font-semibold">
                  {p.badge}
                </span>
              </div>
              <h4
                className="text-[#3d3328] mb-1.5 group-hover:text-[#a8714f] transition-colors"
                style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
              >
                {p.name}
              </h4>
              <p className="text-[#7a6a55] text-xs leading-relaxed">{p.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
