import { Phone, MapPin, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-petshop.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Thapar Pet Shop - Professional Dog Training & Behaviorist in Patiala"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/95 backdrop-blur-sm rounded-full mb-6 animate-fade-in shadow-soft">
            <Star className="w-5 h-5 fill-golden text-golden" />
            <span className="font-semibold text-foreground">4.4</span>
            <span className="text-muted-foreground">• 476 reviews</span>
          </div>

          {/* Main Heading */}
          <h1
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            Professional Dog Training & Behaviorist
          </h1>

          {/* Tagline */}
          <p
            className="text-xl md:text-2xl text-primary-foreground/90 mb-6 animate-fade-in font-medium"
            style={{ animationDelay: "0.2s" }}
          >
            Helping Dogs Develop Discipline, Confidence & Balanced Behavior 🐕
          </p>

          {/* Description */}
          <p
            className="text-primary-foreground/80 text-lg mb-8 max-w-lg animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            At Thapar Pet Shop, dog training and behavior correction come first.
            From obedience training to behavior issues, we help pet parents build
            a healthy bond with their dogs — supported by quality pet food and supplies.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              size="lg"
              className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 btn-bounce shadow-elevated"
              onClick={() => window.open("tel:+919876143761")}
            >
              <Phone className="w-5 h-5" />
              Book Training Session
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 bg-card/90 hover:bg-card text-foreground border-none text-lg px-8 btn-bounce shadow-card"
              onClick={() =>
                window.open(
                  "https://www.google.com/maps/place/Thapar+Pet+Shop/@30.3480865,76.385756,15z/data=!4m6!3m5!1s0x3910291f461023a1:0xed357c6c0ea4c9c0!8m2!3d30.3432435!4d76.3925537!16s%2Fg%2F11p623bk35?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoASAFQAw%3D%3D",
                  "_blank"
                )
              }
            >
              <MapPin className="w-5 h-5" />
              Visit Training Center
            </Button>
          </div>

          {/* Business Hours */}
          <div
            className="inline-flex items-center gap-2 text-primary-foreground/90 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <Clock className="w-5 h-5" />
            <span className="font-medium">Training Available Daily</span>
            <span className="text-primary-foreground/70">
              • 9:00 AM – 9:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* Decorative paw prints */}
      <div className="absolute bottom-10 right-10 text-6xl opacity-20 hidden lg:block animate-bounce-gentle">
        🐾
      </div>
    </section>
  );
};

export default Hero;
