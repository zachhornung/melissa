import { Zap } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function LastMinuteDealsPage() {
  const deals = [
    {
      title: "Barcelona Sagrada Familia Fast-Track Entry",
      description: "Skip the 2-hour line with last-minute tickets. Available for today and tomorrow with instant confirmation.",
      rating: 4.8,
      reviewCount: 45000,
      price: "$38 (Save 20%)",
      image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/barcelona-sagrada-familia?partner_id=YOUR_AFFILIATE_ID",
      badge: "Save 20%",
      features: [
        "Skip-the-line access",
        "Available today",
        "Instant mobile ticket",
      ],
    },
    {
      title: "Rome Colosseum Underground Tour",
      description: "Exclusive access to underground chambers and arena floor. Last-minute availability for this week.",
      rating: 4.9,
      reviewCount: 12000,
      price: "$65 (Was $85)",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/rome-colosseum-underground?pid=YOUR_AFFILIATE_ID",
      badge: "Limited Spots",
      features: [
        "Underground access",
        "Small group (max 15)",
        "Expert archaeologist guide",
      ],
    },
    {
      title: "Bali Sunrise Hike to Mount Batur",
      description: "Early morning volcano hike with breakfast at the summit. Departures available tomorrow morning.",
      rating: 4.7,
      reviewCount: 8900,
      price: "$35 (Save 30%)",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/bali-mount-batur?partner_id=YOUR_AFFILIATE_ID",
      badge: "Save 30%",
      features: [
        "2am pickup from hotel",
        "Breakfast at summit",
        "All equipment included",
      ],
    },
    {
      title: "Dubai Desert Safari & BBQ Dinner",
      description: "Afternoon desert adventure with dune bashing, camel rides, and traditional dinner. Available tonight!",
      rating: 4.6,
      reviewCount: 15000,
      price: "$55 (Save 25%)",
      image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/dubai-desert-safari?pid=YOUR_AFFILIATE_ID",
      badge: "Tonight!",
      features: [
        "Hotel pickup/drop-off",
        "BBQ dinner included",
        "Sunset photo opportunities",
      ],
    },
    {
      title: "New York Broadway Show - Same Day",
      description: "Last-minute orchestra and mezzanine seats for tonight's top Broadway shows. Premium seats at discount prices.",
      rating: 4.5,
      reviewCount: 6700,
      price: "From $79",
      image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/new-york-broadway?pid=YOUR_AFFILIATE_ID",
      features: [
        "Same-day tickets",
        "Premium seating",
        "Instant confirmation",
      ],
    },
    {
      title: "Paris Evening Seine River Cruise",
      description: "Last-minute dinner cruise past illuminated landmarks. Romantic evening with French cuisine and wine.",
      rating: 4.7,
      reviewCount: 23000,
      price: "$89 (Save 15%)",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/paris-seine-cruise?partner_id=YOUR_AFFILIATE_ID",
      badge: "This Evening",
      features: [
        "3-course French dinner",
        "Wine included",
        "Live music",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Last-Minute Deals"
        description="Spontaneous adventures with same-day and this-week availability. Save up to 50% on tours and experiences with last-minute booking discounts."
        icon={<Zap className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure compact />

        <div className="bg-[#c4a35a]/20 border border-[#c4a35a]/30 rounded-xl p-6 mb-12">
          <h3 className="font-semibold text-[#3d3328] mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#c4a35a]" />
            Why Book Last-Minute as a Digital Nomad?
          </h3>
          <p className="text-sm text-[#7a6a55]">
            Your schedule is flexible, so why not take advantage of it? Tour operators often release unsold inventory at
            steep discounts 24-48 hours before departure. Perfect for nomads who can work from anywhere, anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {deals.map((deal, index) => (
            <AffiliateCard key={index} {...deal} />
          ))}
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">How to Score the Best Last-Minute Deals</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">⏰ Check Daily</h4>
              <p className="text-sm text-[#7a6a55]">
                New deals drop every morning around 9am local time. Set a reminder to check GetYourGuide and Viator daily
                for flash sales.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">📱 Enable Push Notifications</h4>
              <p className="text-sm text-[#7a6a55]">
                Download the apps and enable notifications for last-minute deals in your current location. First to know =
                first to book.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🌦️ Watch the Weather</h4>
              <p className="text-sm text-[#7a6a55]">
                Rainy forecast? Outdoor tours often drop prices. Sunny surprise? Indoor museum tours get discounted when
                demand shifts.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🎫 Midweek is Key</h4>
              <p className="text-sm text-[#7a6a55]">
                Tuesday-Thursday tours have the best last-minute discounts. Weekends stay expensive even with unfilled
                spots.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">👥 Solo Advantage</h4>
              <p className="text-sm text-[#7a6a55]">
                Tours need just one more person to run? That's you! Solo travelers can fill odd spots that groups can't.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">💳 Keep Payment Ready</h4>
              <p className="text-sm text-[#7a6a55]">
                The best deals sell out in minutes. Have your payment info saved and be ready to book instantly when you
                see a steal.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white border border-[#a8714f]/20 rounded-xl p-8">
          <h3 className="text-xl font-bold text-[#3d3328] mb-4">Best Cities for Last-Minute Bookings</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-sm">
              <span className="font-semibold text-[#3d3328]">🇮🇹 Rome, Florence, Venice</span>
              <p className="text-[#7a6a55] mt-1">High tour volume = frequent last-minute deals</p>
            </div>
            <div className="text-sm">
              <span className="font-semibold text-[#3d3328]">🇹🇭 Bangkok, Phuket, Chiang Mai</span>
              <p className="text-[#7a6a55] mt-1">Competitive market with daily flash sales</p>
            </div>
            <div className="text-sm">
              <span className="font-semibold text-[#3d3328]">🇪🇸 Barcelona, Madrid, Seville</span>
              <p className="text-[#7a6a55] mt-1">Year-round tourism = consistent discounts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
