import { Phone, MapPin, Clock, Youtube, Heart } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-warm-brown text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐾</span>
              <span className="font-display text-2xl font-bold">Thapar Pet Shop</span>
            </div>
            <p className="text-primary-foreground/80 mb-4">
              Professional dog training and behavior correction in Patiala.
              Helping dogs develop discipline, confidence, and balanced behavior,
              along with quality pet products for everyday care.
            </p>
            <a
              href="https://www.youtube.com/c/RishiThapar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Youtube className="w-5 h-5" />
              Watch Training Videos
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <a href="tel:+919876143761" className="hover:underline">
                  98761 43761
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Lehal Chowk, Rajbaha Rd,<br />
                  near 21 No. Flyover,<br />
                  Baradari, Patiala,<br />
                  Punjab – 147001
                </span>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-display text-lg font-bold mb-4">Business Hours</h4>
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Open Daily</p>
                <p className="text-primary-foreground/80">
                  Training & Store Close at 9:00 PM
                </p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-primary-foreground/10 rounded-lg">
              <p className="font-medium mb-1">🐕 Training Consultations Available</p>
              <p className="text-sm text-primary-foreground/80">
                Visit the store or call ahead to book a dog training or behavior session.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/70 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Thapar Pet Shop. All rights reserved.
          </p>
          <p className="text-primary-foreground/70 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 fill-red-500 text-red-500" /> for well-trained dogs
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
