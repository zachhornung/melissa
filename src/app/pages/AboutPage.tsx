import { Info, Mail, Shield, FileText } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { useState } from "react";

export function AboutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this to your backend
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-16">
      <PageHeader
        title="About Nomad"
        description="Learn about our mission to help digital nomads thrive, our affiliate partnerships, and how we protect your privacy."
        icon={<Info className="w-12 h-12" />}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        {/* About Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Info className="w-8 h-8 text-[#a8714f]" />
            <h2 className="text-3xl font-bold text-[#3d3328]">About Nomad</h2>
          </div>

          <div className="prose prose-sm max-w-none">
            <p className="text-[#7a6a55] leading-relaxed mb-4">
              Nomad was created by digital nomads, for digital nomads. We understand the unique challenges of working
              remotely while traveling the world because we live it every day.
            </p>
            <p className="text-[#7a6a55] leading-relaxed mb-4">
              Our mission is to make location-independent work accessible and sustainable by providing curated resources,
              honest recommendations, and practical guides. Whether you're planning your first nomadic adventure or you're
              a seasoned traveler optimizing your setup, we're here to help.
            </p>
            <p className="text-[#7a6a55] leading-relaxed">
              Everything we recommend has been personally tested by our team across dozens of countries. We only partner
              with services we genuinely use and believe in.
            </p>
          </div>
        </section>

        {/* Affiliate Disclosure */}
        <section id="disclosure" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-[#a8714f]" />
            <h2 className="text-3xl font-bold text-[#3d3328]">Affiliate Disclosure</h2>
          </div>

          <div className="bg-[#ede4d1] rounded-xl p-8 border border-[#a8714f]/20">
            <p className="text-sm text-[#7a6a55] leading-relaxed mb-4">
              <strong>Last Updated: June 9, 2026</strong>
            </p>

            <div className="space-y-4 text-sm text-[#7a6a55] leading-relaxed">
              <p>
                Nomad participates in various affiliate marketing programs, which means we may earn commissions on
                purchases or bookings made through links on our website. This comes at no additional cost to you—you pay
                the same price whether you use our link or go directly to the provider.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">How Affiliate Links Work</h3>
              <p>
                When you click an affiliate link and make a purchase or booking, the company pays us a small commission.
                For example, if you book accommodation through our Booking.com link, they pay us a percentage of the
                booking value. This helps us keep Nomad free and allows us to continue creating helpful content.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Our Affiliate Partners Include</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Accommodation platforms: Booking.com, Airbnb, Selina, Anyplace, Vrbo, Outsite</li>
                <li>Travel insurance: SafetyWing, World Nomads, Heymondo</li>
                <li>Tours & activities: GetYourGuide, Viator</li>
                <li>Coworking: WeWork, Selina, Spaces by Regus, Croissant</li>
                <li>Travel tools: Wise, Revolut, NomadList, Skyscanner, Hopper</li>
                <li>Visa services: iVisa, VisaHQ, Atlas Visa</li>
                <li>Amazon Associates (for gear and equipment recommendations)</li>
              </ul>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Our Editorial Independence</h3>
              <p>
                Our affiliate partnerships do not influence our editorial content. We only recommend products and services
                that we have personally used, researched thoroughly, or that come highly recommended by trusted members of
                the digital nomad community.
              </p>
              <p className="mt-3">
                If a product or service doesn't meet our standards, we won't recommend it—regardless of commission rates.
                Our reputation and your trust are worth more than any affiliate payment.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Price Transparency</h3>
              <p>
                Using our affiliate links will never increase the price you pay. In many cases, we're able to negotiate
                exclusive discounts or bonuses for our readers. When available, these special offers will be clearly
                marked.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Questions About Affiliate Links?</h3>
              <p>
                If you have any questions about our affiliate partnerships or would like more information about a specific
                recommendation, please contact us using the form below. We're always happy to provide additional details
                or alternative options.
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section id="privacy" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-[#a8714f]" />
            <h2 className="text-3xl font-bold text-[#3d3328]">Privacy Policy</h2>
          </div>

          <div className="bg-white rounded-xl p-8 border border-[#e8dec8]">
            <p className="text-sm text-[#7a6a55] leading-relaxed mb-4">
              <strong>Last Updated: June 9, 2026</strong>
            </p>

            <div className="space-y-4 text-sm text-[#7a6a55] leading-relaxed">
              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Information We Collect</h3>
              <p>
                When you use Nomad, we may collect the following information:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Email address (if you subscribe to our newsletter)</li>
                <li>Name and contact information (if you submit the contact form)</li>
                <li>Analytics data: pages viewed, time on site, device type, location (city/country level)</li>
                <li>Cookie data for website functionality and affiliate tracking</li>
              </ul>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">How We Use Your Information</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>To send newsletters and updates (only if you subscribe)</li>
                <li>To respond to your inquiries via the contact form</li>
                <li>To improve our website content and user experience</li>
                <li>To track affiliate conversions and attribute commissions properly</li>
                <li>To understand which content is most valuable to our audience</li>
              </ul>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Data Sharing</h3>
              <p>
                We do not sell your personal information to third parties. We may share data with:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Analytics providers (Google Analytics) to understand website usage</li>
                <li>Email service providers (for newsletter delivery only)</li>
                <li>Affiliate networks to properly credit referrals and track conversions</li>
              </ul>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Cookies</h3>
              <p>
                We use cookies for:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Website functionality and user preferences</li>
                <li>Analytics and performance tracking</li>
                <li>Affiliate link tracking (to ensure we receive credit for referrals you make)</li>
              </ul>
              <p className="mt-3">
                You can control cookies through your browser settings, but some features may not work properly if cookies
                are disabled.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Your Rights</h3>
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Request access to your personal data</li>
                <li>Request correction or deletion of your data</li>
                <li>Unsubscribe from emails at any time (link in every email)</li>
                <li>Opt out of analytics tracking (via browser settings or privacy extensions)</li>
              </ul>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Data Security</h3>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information.
                However, no internet transmission is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Children's Privacy</h3>
              <p>
                Nomad is not intended for users under 18 years of age. We do not knowingly collect personal information
                from children.
              </p>

              <h3 className="font-semibold text-[#3d3328] text-base mt-6 mb-3">Changes to This Policy</h3>
              <p>
                We may update this privacy policy from time to time. The "Last Updated" date at the top will reflect any
                changes. Continued use of Nomad after changes constitutes acceptance of the updated policy.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="w-8 h-8 text-[#a8714f]" />
            <h2 className="text-3xl font-bold text-[#3d3328]">Contact Us</h2>
          </div>

          <div className="bg-white rounded-xl p-8 border border-[#e8dec8]">
            <p className="text-[#7a6a55] mb-6">
              Have questions, feedback, or partnership inquiries? We'd love to hear from you. Fill out the form below and
              we'll get back to you within 24-48 hours.
            </p>

            {submitted && (
              <div className="bg-[#6b7a4a]/10 border border-[#6b7a4a]/30 rounded-lg p-4 mb-6">
                <p className="text-sm text-[#6b7a4a] font-medium">
                  ✓ Thank you for your message! We'll respond within 24-48 hours.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#3d3328] mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[#ede4d1] border border-[#a8714f]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a8714f] text-[#3d3328]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-[#3d3328] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-[#ede4d1] border border-[#a8714f]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a8714f] text-[#3d3328]"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-[#3d3328] mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 bg-[#ede4d1] border border-[#a8714f]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a8714f] text-[#3d3328]"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#3d3328] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-2.5 bg-[#ede4d1] border border-[#a8714f]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a8714f] text-[#3d3328] resize-none"
                  placeholder="Tell us more..."
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 bg-[#a8714f] text-white rounded-lg font-semibold hover:bg-[#8f5f42] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
