import { Button } from "@/components/ui/button";
import { Heart, HandHeart, Users, Gift } from "lucide-react";

const GetInvolvedSection = () => {
  const ways = [
    {
      icon: Heart,
      title: "Make a Donation",
      description:
        "Your financial contribution directly supports our programs helping children access education, healthcare, and essential resources.",
      cta: "Donate Now",
      featured: true,
    },
    {
      icon: HandHeart,
      title: "Volunteer",
      description:
        "Share your time and skills to make a hands-on difference in children's lives through mentoring, teaching, or event support.",
      cta: "Join Us",
      featured: false,
    },
    {
      icon: Users,
      title: "Partner With Us",
      description:
        "Organizations and businesses can create lasting impact through corporate partnerships and sponsorship opportunities.",
      cta: "Become a Partner",
      featured: false,
    },
    {
      icon: Gift,
      title: "In-Kind Donations",
      description:
        "Donate supplies, equipment, clothing, or other materials that directly benefit the children in our programs.",
      cta: "Learn More",
      featured: false,
    },
  ];

  return (
    <section id="get-involved" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Get Involved
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Ways You Can{" "}
            <span className="gradient-text">Make a Difference</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            There are many ways to support our mission. Choose the one that
            resonates with you and become part of our family of changemakers.
          </p>
        </div>

        {/* Ways Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {ways.map((way, index) => (
            <div
              key={way.title}
              className={`rounded-xl p-8 card-elevated ${
                way.featured
                  ? "gradient-primary text-primary-foreground md:col-span-2"
                  : "bg-card"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                  way.featured ? "bg-primary-foreground/20" : "bg-primary/10"
                }`}
              >
                <way.icon
                  className={`w-7 h-7 ${
                    way.featured ? "text-primary-foreground" : "text-primary"
                  }`}
                />
              </div>
              <h3
                className={`font-display text-2xl font-semibold mb-3 ${
                  way.featured ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {way.title}
              </h3>
              <p
                className={`leading-relaxed mb-6 ${
                  way.featured
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {way.description}
              </p>
              <Button
                variant={way.featured ? "hero-outline" : "default"}
                size="lg"
              >
                {way.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
