import { ExternalLink, Star } from "lucide-react";

interface AffiliateCardProps {
  title: string;
  description: string;
  rating?: number;
  reviewCount?: number;
  price?: string;
  image: string;
  affiliateUrl: string;
  badge?: string;
  features?: string[];
}

export function AffiliateCard({
  title,
  description,
  rating,
  reviewCount,
  price,
  image,
  affiliateUrl,
  badge,
  features,
}: AffiliateCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-[#e8dec8]">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        {badge && (
          <div className="absolute top-3 left-3 bg-[#a8714f] text-white px-3 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-semibold text-[#3d3328] mb-2">{title}</h3>

        {rating && (
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating) ? "fill-[#c4a35a] text-[#c4a35a]" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-[#7a6a55]">
              {rating} {reviewCount && `(${reviewCount.toLocaleString()} reviews)`}
            </span>
          </div>
        )}

        <p className="text-sm text-[#7a6a55] mb-4 line-clamp-2">{description}</p>

        {features && features.length > 0 && (
          <ul className="mb-4 space-y-1">
            {features.slice(0, 3).map((feature, index) => (
              <li key={index} className="text-sm text-[#7a6a55] flex items-start gap-2">
                <span className="text-[#a8714f] mt-1">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {price && (
          <p className="text-lg font-semibold text-[#3d3328] mb-4">{price}</p>
        )}

        <a
          href={affiliateUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[#a8714f] text-white rounded-lg font-semibold hover:bg-[#8f5f42] transition-colors"
        >
          View Details
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
