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
          alt="Thapar Pet Shop - Your trusted pet store in Patiala"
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
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Thapar Pet Shop
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-6 animate-fade-in font-medium" style={{ animationDelay: "0.2s" }}>
            Your Trusted Pet Care Partner in Patiala 🐾
          </p>

          {/* Description */}
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg animate-fade-in" style={{ animationDelay: "0.3s" }}>
            Quality pet food, accessories, and supplies for your furry friends. 
            Serving Patiala with love and care for over a decade.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button
              size="lg"
              className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 btn-bounce shadow-elevated"
              onClick={() => window.open("tel:+919876143761")}
            >
              <Phone className="w-5 h-5" />
              Call Now: 098761 43761
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 bg-card/90 hover:bg-card text-foreground border-none text-lg px-8 btn-bounce shadow-card"
              onClick={() => window.open("https://maps.google.com/?q=Thapar+Pet+Shop+Patiala", "_blank")}
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </Button>
          </div>

          {/* Business Hours */}
          <div className="inline-flex items-center gap-2 text-primary-foreground/90 animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <Clock className="w-5 h-5" />
            <span className="font-medium">Open Today</span>
            <span className="text-primary-foreground/70">• Closes at 9:00 PM</span>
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
