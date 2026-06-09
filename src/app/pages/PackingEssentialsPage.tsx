import { Backpack } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function PackingEssentialsPage() {
  const essentials = [
    {
      title: "Aer Travel Pack 3",
      description: "The ultimate carry-on backpack for digital nomads. Fits under airplane seats, opens like a suitcase, and has a laptop compartment.",
      rating: 4.8,
      reviewCount: 3200,
      price: "$299",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B08XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      badge: "Editor's Choice",
      features: [
        "Carry-on approved (40L)",
        "Laptop compartment (16\")",
        "Lifetime warranty",
      ],
    },
    {
      title: "Apple MacBook Air M3",
      description: "Lightweight powerhouse for remote work. 18-hour battery life, fanless design, and incredible performance for coding and design.",
      rating: 4.9,
      reviewCount: 15000,
      price: "$1,099",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      badge: "Most Popular",
      features: [
        "18-hour battery life",
        "2.7 lbs ultra-light",
        "M3 chip performance",
      ],
    },
    {
      title: "Anker 737 Power Bank (24,000mAh)",
      description: "Charge your laptop, phone, and tablet multiple times. Essential for long flights and power outages in remote locations.",
      rating: 4.7,
      reviewCount: 8500,
      price: "$149",
      image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      features: [
        "24,000mAh capacity",
        "140W laptop charging",
        "Charge 3 devices at once",
      ],
    },
    {
      title: "Bose QuietComfort Ultra Headphones",
      description: "World-class noise cancellation for flights, cafes, and coworking spaces. Crystal clear call quality for video meetings.",
      rating: 4.6,
      reviewCount: 12000,
      price: "$429",
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      badge: "Best ANC",
      features: [
        "Best-in-class noise cancellation",
        "24-hour battery life",
        "Superior call quality",
      ],
    },
    {
      title: "Roost Laptop Stand V3",
      description: "Portable, adjustable laptop stand that fits in your pocket. Turn any space into an ergonomic workspace.",
      rating: 4.5,
      reviewCount: 4200,
      price: "$79.95",
      image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      features: [
        "Weighs only 6oz",
        "Adjustable height",
        "Supports up to 10lbs",
      ],
    },
    {
      title: "Cable Organizer Roll",
      description: "Keep all your cables, adapters, and chargers organized. Compact roll with multiple compartments and elastic straps.",
      rating: 4.4,
      reviewCount: 6800,
      price: "$19.99",
      image: "https://images.unsplash.com/photo-1558089687-e4e3c8d2e7c8?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      features: [
        "Water-resistant material",
        "Multiple compartments",
        "Compact and lightweight",
      ],
    },
    {
      title: "Universal Travel Adapter",
      description: "All-in-one adapter works in 200+ countries. USB-C PD, USB-A ports, and AC outlet all in one compact device.",
      rating: 4.6,
      reviewCount: 9200,
      price: "$39.99",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      features: [
        "Works in 200+ countries",
        "USB-C PD + USB-A ports",
        "Fuse protection",
      ],
    },
    {
      title: "Logitech MX Master 3S Mouse",
      description: "Premium wireless mouse with hyper-fast scrolling. Works on any surface including glass. 70-day battery life.",
      rating: 4.8,
      reviewCount: 11000,
      price: "$99.99",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      badge: "Top Rated",
      features: [
        "70-day battery life",
        "Works on any surface",
        "Silent clicks",
      ],
    },
    {
      title: "Scrubba Wash Bag",
      description: "Portable washing machine in a bag. Wash clothes anywhere in 3 minutes. Save money on laundry services.",
      rating: 4.3,
      reviewCount: 2100,
      price: "$59.95",
      image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.amazon.com/dp/B0XXXXXX?tag=YOUR_AMAZON_ASSOCIATE_ID",
      features: [
        "Wash clothes in 3 minutes",
        "Doubles as dry bag",
        "Compact and lightweight",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Packing Essentials"
        description="Curated gear recommendations for digital nomads. Everything you need to work remotely and travel light, tested by experienced nomads."
        icon={<Backpack className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure />

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Must-Have Gear for Remote Work & Travel</h2>
          <p className="text-[#7a6a55] max-w-3xl">
            These are the essential items that experienced digital nomads actually use and recommend. We've tested these
            products across dozens of countries and can vouch for their durability and value.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {essentials.map((item, index) => (
            <AffiliateCard key={index} {...item} />
          ))}
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Nomad Packing Philosophy</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Quality Over Quantity</h4>
              <p className="text-sm text-[#7a6a55]">
                Buy once, cry once. Invest in quality gear that will last years, not cheap items you'll replace every few
                months. Durable gear is more sustainable and cost-effective long-term.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Multi-Purpose Items</h4>
              <p className="text-sm text-[#7a6a55]">
                Every item should serve multiple purposes. A sarong is a beach towel, blanket, and privacy curtain. A
                power bank charges your phone, laptop, and camera.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Carry-On Only</h4>
              <p className="text-sm text-[#7a6a55]">
                Master the art of carry-on only travel. No checked bag fees, no lost luggage anxiety, and the freedom to
                hop on last-minute flights without waiting at baggage claim.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">The 3-Month Test</h4>
              <p className="text-sm text-[#7a6a55]">
                If you haven't used something in 3 months, ship it home or donate it. Your back will thank you. Most
                nomads overpack initially and pare down after their first few months.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#a8714f]/20 rounded-xl p-8">
          <h3 className="text-xl font-bold text-[#3d3328] mb-4">Tech Setup by Work Type</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-[#a8714f] pl-4">
              <h4 className="font-semibold text-[#3d3328] mb-1">Software Developer / Engineer</h4>
              <p className="text-sm text-[#7a6a55]">
                MacBook Pro 14" or ThinkPad X1 Carbon, mechanical keyboard, external monitor (portable), laptop stand,
                noise-cancelling headphones, and high-capacity power bank.
              </p>
            </div>
            <div className="border-l-4 border-[#a8714f] pl-4">
              <h4 className="font-semibold text-[#3d3328] mb-1">Designer / Creative</h4>
              <p className="text-sm text-[#7a6a55]">
                MacBook Pro 16" or Dell XPS, Wacom tablet, color-calibrated portable monitor, high-quality headphones,
                mouse, and external SSD for backups.
              </p>
            </div>
            <div className="border-l-4 border-[#a8714f] pl-4">
              <h4 className="font-semibold text-[#3d3328] mb-1">Writer / Content Creator</h4>
              <p className="text-sm text-[#7a6a55]">
                MacBook Air or lightweight Windows ultrabook, portable keyboard, noise-cancelling headphones, and a good
                webcam for client calls.
              </p>
            </div>
            <div className="border-l-4 border-[#a8714f] pl-4">
              <h4 className="font-semibold text-[#3d3328] mb-1">Video Editor / Videographer</h4>
              <p className="text-sm text-[#7a6a55]">
                MacBook Pro 16" (M3 Max), 2-4TB external SSD, portable monitor, color-accurate display, and multiple high-
                capacity power banks for field work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
