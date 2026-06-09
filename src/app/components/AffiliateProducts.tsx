import { useState } from "react";
import { Star, ShoppingCart, ExternalLink, Tag } from "lucide-react";

type Category = "All" | "Travel Gear" | "Tech & Devices" | "Bags & Luggage" | "Wellness";

const PRODUCTS = [
  {
    id: 1,
    name: "Patagonia Black Hole 40L Duffel",
    brand: "Patagonia",
    category: "Bags & Luggage",
    price: "$149",
    originalPrice: "$169",
    rating: 4.9,
    reviews: 12400,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&auto=format",
    badge: "Best Seller",
    commission: "Earns 12% commission",
    description: "Weatherproof carry-on duffel built for one-bag travel. Backpack straps and recycled materials.",
    link: "#",
  },
  {
    id: 2,
    name: "Sony WH-1000XM5 Headphones",
    brand: "Sony",
    category: "Tech & Devices",
    price: "$349",
    originalPrice: null,
    rating: 4.8,
    reviews: 8730,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&auto=format",
    badge: "Editor's Pick",
    commission: "Earns 8% commission",
    description: "Industry-leading noise cancellation for coworking, flights, and busy cafés. 30-hour battery.",
    link: "#",
  },
  {
    id: 3,
    name: "Peak Design Travel Backpack 30L",
    brand: "Peak Design",
    category: "Bags & Luggage",
    price: "$229",
    originalPrice: "$259",
    rating: 4.7,
    reviews: 2140,
    image: "https://images.unsplash.com/photo-1622560481979-f5b0174f3ec1?w=400&h=400&fit=crop&auto=format",
    badge: "Top Rated",
    commission: "Earns 10% commission",
    description: "Expandable carry-on with laptop sleeve, hidden straps, and quick-access pockets.",
    link: "#",
  },
  {
    id: 4,
    name: "MacBook Air M3 13\"",
    brand: "Apple",
    category: "Tech & Devices",
    price: "$1,099",
    originalPrice: null,
    rating: 4.9,
    reviews: 45200,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&auto=format",
    badge: "Recommended",
    commission: "Earns 4% commission",
    description: "Fanless, all-day battery, and light enough to live in your daypack. The nomad workhorse.",
    link: "#",
  },
  {
    id: 5,
    name: "Anker 737 Power Bank (140W)",
    brand: "Anker",
    category: "Tech & Devices",
    price: "$149",
    originalPrice: "$179",
    rating: 4.7,
    reviews: 6800,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop&auto=format",
    badge: "Staff Favorite",
    commission: "Earns 9% commission",
    description: "Charges a MacBook and phone twice over. TSA-friendly capacity, USB-C PD output.",
    link: "#",
  },
  {
    id: 6,
    name: "Allbirds Tree Runner",
    brand: "Allbirds",
    category: "Travel Gear",
    price: "$98",
    originalPrice: null,
    rating: 4.8,
    reviews: 19600,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&auto=format",
    badge: "Travel Favorite",
    commission: "Earns 7% commission",
    description: "Lightweight, machine-washable, and breathable. The shoe that does cities, hikes, and flights.",
    link: "#",
  },
];

const CATEGORIES: Category[] = ["All", "Travel Gear", "Tech & Devices", "Bags & Luggage", "Wellness"];

export function AffiliateProducts() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = activeCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="py-20 bg-[#3d3328]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#a8714f] text-sm font-semibold uppercase tracking-widest mb-3">
            Affiliate Picks
          </p>
          <h2
            className="text-white mb-4"
            style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.15 }}
          >
            Gear Tested by
            <span className="italic text-[#a8714f]"> 50,000+ Nomads</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-base">
            Products we've vetted, tested, and actually carry on the road.
            We earn a small commission when you shop — at no extra cost to you.
          </p>
        </div>

        {/* Disclosure banner */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mb-8 max-w-xl">
          <Tag className="w-4 h-4 text-[#a8714f] shrink-0" />
          <p className="text-white/60 text-xs">
            <strong className="text-white/80">Affiliate Disclosure:</strong> Nomad earns commissions from qualifying purchases. This supports our free resources for remote workers.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-[#a8714f] text-[#3d3328] border-[#a8714f]"
                  : "bg-white/5 text-white/70 border-white/15 hover:border-white/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/8 hover:border-white/20 transition-all group"
            >
              {/* Image */}
              <div className="relative h-52 bg-white/5 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="text-xs bg-[#c4a35a] text-[#3d3328] px-2.5 py-1 rounded-full font-semibold">
                    {product.badge}
                  </span>
                </div>
                {product.originalPrice && (
                  <div className="absolute top-3 right-3">
                    <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-medium">
                      Sale
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-[#a8714f] text-xs font-semibold uppercase tracking-wide mb-1">
                  {product.brand}
                </p>
                <h3
                  className="text-white mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1rem" }}
                >
                  {product.name}
                </h3>
                <p className="text-white/50 text-sm mb-4 leading-relaxed line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${star <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-white/20"}`}
                      />
                    ))}
                  </div>
                  <span className="text-white/60 text-xs">{product.rating} ({product.reviews.toLocaleString()})</span>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-white"
                      style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700 }}
                    >
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-white/40 text-sm line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  <a
                    href={product.link}
                    className="flex items-center gap-1.5 px-4 py-2 bg-[#a8714f] text-[#3d3328] rounded-lg text-sm font-semibold hover:bg-[#b9825d] transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Shop
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <p className="text-white/30 text-xs mt-3">{product.commission}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white rounded-xl font-medium hover:bg-white/5 transition-all"
          >
            Browse All Recommended Gear <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
