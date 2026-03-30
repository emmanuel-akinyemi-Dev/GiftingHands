import { TrendingUp, School, Home, Utensils } from "lucide-react";

const ImpactSection = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: "5,000+",
      label: "Children Supported",
      description: "Lives transformed through our programs",
    },
    {
      icon: School,
      value: "120+",
      label: "Schools Partnered",
      description: "Educational institutions we work with",
    },
    {
      icon: Home,
      value: "50+",
      label: "Communities Reached",
      description: "Across multiple regions",
    },
    {
      icon: Utensils,
      value: "100K+",
      label: "Meals Provided",
      description: "Nutritious meals every year",
    },
  ];

  return (
    <section id="impact" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Impact
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Together, We Create{" "}
            <span className="gradient-text">Real Change</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Every donation, every volunteer hour, and every act of kindness
            contributes to our growing impact. Here's what we've achieved
            together.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-card rounded-xl p-8 text-center card-elevated"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <p className="font-display text-4xl md:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </p>
              <h3 className="font-semibold text-foreground text-lg mb-1">
                {stat.label}
              </h3>
              <p className="text-muted-foreground text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
