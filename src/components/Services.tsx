import { Package, Bone, ShoppingBag, Truck, Fish, Bird } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Bone,
      title: "Dog Training Programs",
      description:
        "Professional dog training focused on obedience, discipline, and building positive behavior.",
      items: [
        "Basic Obedience",
        "Advanced Training",
        "Puppy Training",
        "Leash Manners",
      ],
    },
    {
      icon: Package,
      title: "Dog Behaviorist Consultation",
      description:
        "Expert behavior assessment and correction for common and complex dog behavior issues.",
      items: [
        "Behavior Analysis",
        "Aggression Issues",
        "Anxiety & Fear",
        "Habit Correction",
      ],
    },
    {
      icon: ShoppingBag,
      title: "Training Accessories",
      description:
        "Essential tools and accessories to support effective training and daily discipline.",
      items: [
        "Leashes & Collars",
        "Training Aids",
        "Reward Treats",
        "Harnesses",
      ],
    },
    {
      icon: Fish,
      title: "Fish Supplies",
      description:
        "Complete solutions for aquarium setup, maintenance, and healthy aquatic life.",
      items: ["Aquariums", "Fish Food", "Filters", "Decorations"],
    },
    {
      icon: Bird,
      title: "Bird Supplies",
      description:
        "Nutritious bird food, cages, and accessories for happy and healthy birds.",
      items: ["Bird Feed", "Cages", "Perches", "Toys"],
    },
    {
      icon: Truck,
      title: "In-Store Support & Pickup",
      description:
        "Visit us for training consultations, product guidance, and quick in-store pickup.",
      items: [
        "Training Guidance",
        "Same Day Pickup",
        "Easy Parking",
        "Friendly Support",
      ],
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
            Dog Training Comes First
          </h2>
          <p className="text-muted-foreground text-lg">
            We specialize in professional dog training and behavior correction,
            supported by quality pet supplies to ensure your dog’s overall well-being.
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
            Need help with dog training or behavior issues? Speak directly with our expert.
          </p>
          <a
            href="tel:+919876143761"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Call to Book a Training Session →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
