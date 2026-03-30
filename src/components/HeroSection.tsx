import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-children.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 md:pt-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Happy children smiling together"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Heart className="w-4 h-4 text-primary-foreground fill-current" />
            <span className="text-white text-sm font-medium">
              Making a difference since 2010
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Every Child Deserves <span className="text-accent">Love, Care</span>{" "}
            & A Chance to Thrive
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
            Gifting Hands is dedicated to empowering disabled and less
            privileged children through education, healthcare, and the warmth of
            community support.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl">
              <Heart className="w-5 h-5" />
              Donate Now
            </Button>
            <Button
              className="bg-white text-black hover:bg-white/90 border-white"
              size="xl"
            >
              Learn More
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-primary-foreground/20">
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">
                5,000+
              </p>
              <p className="text-white/70 text-sm mt-1">Children Helped</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">
                50+
              </p>
              <p className="text-white/70 text-sm mt-1">Communities</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">
                15+
              </p>
              <p className="text-white/70 text-sm mt-1">Years of Service</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/50 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
