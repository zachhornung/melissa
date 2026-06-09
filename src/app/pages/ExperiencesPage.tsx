import { Compass } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AffiliateDisclosure } from "../components/AffiliateDisclosure";
import { AffiliateCard } from "../components/AffiliateCard";
import { Link } from "react-router";

export function ExperiencesPage() {
  const platforms = [
    {
      title: "GetYourGuide",
      description: "Discover and book tours, activities, and experiences in 16,000+ destinations worldwide. From walking tours to adventure activities.",
      rating: 4.6,
      reviewCount: 950000,
      image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.getyourguide.com/?partner_id=YOUR_AFFILIATE_ID",
      badge: "Most Popular",
      features: [
        "16,000+ destinations worldwide",
        "Free cancellation up to 24h",
        "Instant confirmation",
      ],
    },
    {
      title: "Viator",
      description: "A TripAdvisor company offering 300,000+ travel experiences. Trusted reviews and flexible booking options.",
      rating: 4.5,
      reviewCount: 1200000,
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop",
      affiliateUrl: "https://www.viator.com/?pid=YOUR_AFFILIATE_ID",
      features: [
        "300,000+ experiences",
        "Low price guarantee",
        "Reserve now, pay later",
      ],
    },
  ];

  const experienceTypes = [
    {
      title: "Self-Guided Tours",
      description: "Explore at your own pace with audio guides and mobile apps",
      icon: "🗺️",
      link: "/experiences/self-guided",
    },
    {
      title: "Group Tours",
      description: "Meet fellow travelers on guided group experiences",
      icon: "👥",
      link: "/experiences/group-tours",
    },
    {
      title: "Last-Minute Deals",
      description: "Save up to 50% on tours available today or this week",
      icon: "⚡",
      link: "/experiences/last-minute",
    },
  ];

  return (
    <div className="pt-16">
      <PageHeader
        title="Experiences & Tours"
        description="Balance work and adventure with unforgettable experiences. Book tours, activities, and local experiences while working remotely around the world."
        icon={<Compass className="w-12 h-12" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <AffiliateDisclosure />

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {experienceTypes.map((type, index) => (
            <Link
              key={index}
              to={type.link}
              className="bg-white rounded-xl p-6 border border-[#e8dec8] hover:shadow-lg transition-shadow group"
            >
              <div className="text-4xl mb-3">{type.icon}</div>
              <h3 className="font-semibold text-[#3d3328] mb-2 group-hover:text-[#a8714f] transition-colors">
                {type.title}
              </h3>
              <p className="text-sm text-[#7a6a55]">{type.description}</p>
            </Link>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-[#3d3328] mb-4">Our Trusted Booking Partners</h2>
          <p className="text-[#7a6a55] max-w-3xl mb-8">
            We've partnered with the world's leading tour and activity platforms to bring you the best experiences
            with flexible cancellation and instant booking confirmation.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {platforms.map((platform, index) => (
              <AffiliateCard key={index} {...platform} />
            ))}
          </div>
        </div>

        <div className="bg-[#ede4d1] rounded-xl p-8">
          <h3 className="text-2xl font-bold text-[#3d3328] mb-6">Tips for Booking Experiences as a Nomad</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Book Around Your Work Schedule</h4>
              <p className="text-sm text-[#7a6a55]">
                Look for morning or sunset tours that don't interfere with your work hours. Many experiences start
                early or late in the day.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Check WiFi Availability</h4>
              <p className="text-sm text-[#7a6a55]">
                For full-day tours, ask if WiFi is available. Some tour buses and boats offer connectivity for
                remote workers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Free Cancellation is Key</h4>
              <p className="text-sm text-[#7a6a55]">
                Work emergencies happen. Always book tours with free cancellation up to 24 hours before to maintain
                flexibility.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-[#3d3328] mb-2">Solo-Friendly Options</h4>
              <p className="text-sm text-[#7a6a55]">
                Look for "no single supplement" or small group tours perfect for solo travelers. Great for networking
                with other nomads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
