import { Building2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";

export function AccommodationsPage() {
  const accommodations = [
    {
      title: "Booking.com",
      description: "Find apartments, hotels, and unique stays worldwide. Perfect for short and long-term rentals with flexible cancellation.",
      rating: 4.5,
      reviewCount: 1500000,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.booking.com/?aid=YOUR_AFFILIATE_ID",
      badge: "Popular Choice",
      features: [
        "Free cancellation on most properties",
        "Loyalty program with discounts",
        "Apartments, hotels, and unique stays",
      ],
    },
    {
      title: "Selina",
      description: "Co-living spaces designed for digital nomads with coworking, community events, and flexible stays.",
      rating: 4.3,
      reviewCount: 25000,
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.selina.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Nomad Favorite",
      features: [
        "Built-in coworking spaces",
        "Community events and networking",
        "Global locations in 25+ countries",
      ],
    },
    {
      title: "Anyplace",
      description: "Furnished apartments for remote workers with all-inclusive pricing. Monthly stays with no hidden fees.",
      rating: 4.6,
      reviewCount: 8500,
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.anyplace.com/?ref=YOUR_AFFILIATE_ID",
      badge: "Best Value",
      features: [
        "All-inclusive pricing (WiFi, utilities)",
        "Fully furnished apartments",
        "Flexible monthly contracts",
      ],
    },
    {
      title: "Airbnb (Monthly Stays)",
      description: "Long-term rentals with monthly discounts. Live like a local in apartments, homes, and unique properties.",
      rating: 4.4,
      reviewCount: 2000000,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.airbnb.com/a/YOUR_AFFILIATE_ID",
      features: [
        "Monthly discounts up to 50%",
        "Entire homes and apartments",
        "Verified listings worldwide",
      ],
    },
    {
      title: "Vrbo",
      description: "Vacation rentals perfect for longer stays. Entire homes with full kitchens and workspace.",
      rating: 4.3,
      reviewCount: 750000,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.vrbo.com/?ref=YOUR_AFFILIATE_ID",
      features: [
        "Entire homes and condos",
        "Great for families or groups",
        "Weekly and monthly discounts",
      ],
    },
    {
      title: "Outsite",
      description: "Co-living spaces in inspiring locations with built-in community and workspace.",
      rating: 4.7,
      reviewCount: 3200,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.outsite.co/?ref=YOUR_AFFILIATE_ID",
      badge: "Premium",
      features: [
        "Beautiful locations worldwide",
        "Community-focused living",
        "Included coworking and events",
      ],
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Accommodations"
        description="Find the perfect place to stay while working remotely. From co-living spaces to furnished apartments, we've partnered with the best accommodation providers for digital nomads."
        icon={<Building2 className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure />

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Our Top Picks</h2>
          <p className="text-[#7a6a55] max-w-3xl">
            We've carefully selected accommodation platforms that understand the needs of remote workers.
            All partners offer flexible stays, reliable WiFi, and dedicated workspaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accommodations.map((accommodation, index) => (
            <AffiliateCard key={index} {...accommodation} />
          ))}
        </div>

        <div className="mt-16 bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-4">Booking Tips for Remote Workers</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Check WiFi Speed</h4>
              <p className="text-sm text-[#7a6a55]">
                Always verify internet speed before booking. Look for listings that mention specific download/upload speeds.
                Aim for at least 25 Mbps download.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Workspace Setup</h4>
              <p className="text-sm text-[#7a6a55]">
                Check photos for a dedicated desk and comfortable chair. Natural light and quiet surroundings are essential
                for productivity.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Monthly Discounts</h4>
              <p className="text-sm text-[#7a6a55]">
                Most platforms offer 20-50% discounts for monthly stays. Don't be afraid to message hosts directly to
                negotiate longer-term rates.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Cancellation Policy</h4>
              <p className="text-sm text-[#7a6a55]">
                Opt for flexible cancellation when possible. Plans change frequently as a nomad, and you'll want the freedom
                to adjust.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
