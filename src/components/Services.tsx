import { Package, Bone, ShoppingBag, Truck, Fish, Bird } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Bone,
      title: "Pet Food",
      description: "Premium dry food, wet food, and treats for dogs and cats from top brands.",
      items: ["Royal Canin", "Pedigree", "Whiskas", "Drools"],
    },
    {
      icon: Fish,
      title: "Fish Supplies",
      description: "Everything for your aquatic friends including tanks, filters, and fish food.",
      items: ["Aquariums", "Fish Food", "Filters", "Decorations"],
    },
    {
      icon: Bird,
      title: "Bird Supplies",
      description: "Quality bird food, cages, and accessories for your feathered companions.",
      items: ["Bird Feed", "Cages", "Perches", "Toys"],
    },
    {
      icon: ShoppingBag,
      title: "Accessories",
      description: "Collars, leashes, beds, toys, and grooming supplies for all pets.",
      items: ["Collars & Leashes", "Beds", "Toys", "Grooming"],
    },
    {
      icon: Package,
      title: "Health & Hygiene",
      description: "Supplements, vitamins, shampoos, and health care products.",
      items: ["Vitamins", "Shampoos", "Dental Care", "Supplements"],
    },
    {
      icon: Truck,
      title: "In-Store Pickup",
      description: "Order ahead and pick up at your convenience. Quick and easy!",
      items: ["Same Day Ready", "No Wait Time", "Easy Parking", "Friendly Service"],
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Everything Your Pet Needs
          </h2>
          <p className="text-muted-foreground text-lg">
            From premium pet food to essential accessories, we've got all your pet care needs covered 
            under one roof.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group bg-card border-border/50 overflow-hidden card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-soft-green rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-4">
                  {service.description}
                </p>

                {/* Items */}
                <div className="flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1 bg-secondary text-secondary-foreground rounded-full font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for? We can special order for you!
          </p>
          <a
            href="tel:+919876143761"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Call us at 098761 43761 →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
