import { Heart, Users, GraduationCap, Stethoscope } from "lucide-react";

const AboutSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Compassion",
      description:
        "We believe in treating every child with love, dignity, and respect.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Building strong networks of support around children and families.",
    },
    {
      icon: GraduationCap,
      title: "Education",
      description:
        "Providing access to quality education that transforms futures.",
    },
    {
      icon: Stethoscope,
      title: "Healthcare",
      description:
        "Ensuring children receive the medical care they need to thrive.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Mission
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
            Empowering Children,{" "}
            <span className="gradient-text">Changing Lives</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Gifting Hands exists to create a world where every child, regardless
            of ability or circumstance, has the opportunity to reach their full
            potential. We focus on disabled children and those from
            underprivileged backgrounds, providing them with the resources,
            support, and love they need.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="card-elevated bg-card rounded-xl p-6 text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
