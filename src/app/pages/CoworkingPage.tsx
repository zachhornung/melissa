import { Wifi } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function CoworkingPage() {
  const coworkingServices = [
    {
      title: "WeWork All Access",
      description: "Global network of premium coworking spaces in 800+ locations worldwide. Unlimited access to any WeWork location.",
      rating: 4.5,
      reviewCount: 125000,
      price: "From $299/month",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.wework.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Most Locations",
      features: [
        "800+ locations worldwide",
        "24/7 access",
        "Meeting rooms included",
      ],
    },
    {
      title: "Selina CoWork Pass",
      description: "Work at any Selina location globally. Stay and work in the same building with accommodation + coworking bundles.",
      rating: 4.4,
      reviewCount: 12000,
      price: "From $150/month",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.selina.com/cowork?ref=YOUR_AFFILIATE_ID",
      badge: "Best Value",
      features: [
        "100+ locations globally",
        "Accommodation bundles",
        "Community events",
      ],
    },
    {
      title: "Spaces by Regus",
      description: "Creative coworking environments in 80+ countries. Day passes and monthly memberships available.",
      rating: 4.3,
      reviewCount: 45000,
      price: "From $199/month",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.spacesworks.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "3,000+ locations",
        "Flexible day passes",
        "Meeting room credits",
      ],
    },
    {
      title: "Croissant Coworking Pass",
      description: "Access 700+ coworking spaces with one membership. No contracts, cancel anytime, perfect for nomads.",
      rating: 4.6,
      reviewCount: 3500,
      price: "From $99/month",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getcroissant.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Flexible",
      features: [
        "700+ spaces included",
        "No contracts",
        "Works in major US cities",
      ],
    },
    {
      title: "KoHub Coworking (Koh Lanta)",
      description: "Tropical coworking paradise in Thailand with beachside workspace, strong WiFi, and vibrant digital nomad community.",
      rating: 4.8,
      reviewCount: 1200,
      price: "$120/month",
      image: "https://images.unsplash.com/photo-1559223607-a43c990e3c24?w=800&auto=format&fit=crop",
      affiliateUrl: "https://kohub.org/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Beachside location",
        "100mbps fiber internet",
        "Community-focused",
      ],
    },
    {
      title: "Second Home (Lisbon & London)",
      description: "Beautiful design-focused workspaces with indoor gardens. Premium experience for creative professionals.",
      rating: 4.7,
      reviewCount: 2800,
      price: "From $350/month",
      image: "https://images.unsplash.com/photo-1497366672149-e5e4b4d34eb3?w=800&auto=format&fit=crop",
      affiliateUrl: "https://secondhome.io/?ref=YOUR_AFFILIATE_ID",
      badge: "Premium",
      features: [
        "Award-winning design",
        "Indoor garden workspace",
        "Cultural events",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Coworking Spaces"
        description="Find productive workspaces around the world. From global chains to local gems, discover coworking spaces with fast WiFi, great coffee, and vibrant communities."
        icon={<Wifi className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure compact />

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Global Coworking Networks</h2>
          <p className="text-[#7a6a55] max-w-3xl">
            These coworking memberships give you access to hundreds or thousands of locations worldwide, perfect for
            digital nomads who move frequently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {coworkingServices.map((service, index) => (
            <AffiliateCard key={index} {...service} />
          ))}
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">What to Look For in a Coworking Space</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🌐 Internet Speed</h4>
              <p className="text-sm text-[#7a6a55]">
                Minimum 50mbps download, 25mbps upload. Ask for a speed test before committing to a monthly membership.
                Fiber connection is ideal.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🎧 Quiet Zones</h4>
              <p className="text-sm text-[#7a6a55]">
                Look for designated quiet areas or phone booths. Open-plan spaces can get noisy during events and
                networking hours.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">⏰ Operating Hours</h4>
              <p className="text-sm text-[#7a6a55]">
                Check if the space offers 24/7 access. Important for remote workers with odd hours or different time zones
                to manage.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">☕ Amenities</h4>
              <p className="text-sm text-[#7a6a55]">
                Free coffee, printing, meeting rooms, and kitchen facilities add significant value. Calculate the real cost
                including extras.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">👥 Community Vibe</h4>
              <p className="text-sm text-[#7a6a55]">
                Visit during your intended working hours to gauge the atmosphere. Some spaces are social, others are heads-
                down productive.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">📍 Location</h4>
              <p className="text-sm text-[#7a6a55]">
                Consider commute time and neighborhood. Being near cafes, gyms, and lunch spots improves your daily routine
                significantly.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#a8714f]/20 rounded-xl p-8">
          <h3 className="text-xl font-bold text-[#3d3328] mb-4">Top Coworking Cities for Digital Nomads</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇵🇹 Lisbon, Portugal</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Second Home, IDEA Spaces, Cowork Central. Thriving nomad scene with 100+ coworking options.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: €150-250/month</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇹🇭 Chiang Mai, Thailand</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Punspace, CAMP, Alt_ChiangMai. Legendary digital nomad hub with affordable, high-quality spaces.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: $80-150/month</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇲🇽 Playa del Carmen, Mexico</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Selina CoWork, Nest Coworking. Beach town with strong nomad community and reliable infrastructure.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: $120-200/month</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇮🇩 Bali, Indonesia</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Dojo Bali, Outpost, Hubud. Iconic nomad destination with coworking in Ubud, Canggu, and Seminyak.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: $90-180/month</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇨🇴 Medellín, Colombia</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Selina, WeWork, Atom House. Year-round spring weather and excellent coworking infrastructure.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: $100-180/month</p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">🇪🇪 Tallinn, Estonia</h4>
              <p className="text-sm text-[#7a6a55] mb-2">
                Lift99, Spring Hub. Digital-first country with e-residency and fast internet everywhere.
              </p>
              <p className="text-xs text-[#a8714f]">Avg: €120-200/month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
