import { Heart, Award, Users, CheckCircle } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "Passionate About Pets",
      description: "We treat every pet like family and provide personalized care recommendations.",
    },
    {
      icon: Award,
      title: "Trusted Quality",
      description: "Only the best brands and products that meet our high standards.",
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Proudly serving Patiala pet lovers with dedicated local support.",
    },
  ];

  const highlights = [
    "Wide range of premium pet food",
    "Expert pet care advice",
    "Convenient in-store pickup",
    "Friendly & knowledgeable staff",
    "Competitive pricing",
    "10+ years of experience",
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            More Than Just a Pet Shop
          </h2>
          <p className="text-muted-foreground text-lg">
            At Thapar Pet Shop, we believe every pet deserves the best. Located in the heart of Patiala, 
            we've been your neighborhood's trusted pet care destination for over a decade.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card p-8 rounded-2xl shadow-card card-hover text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Why Choose Thapar Pet Shop?
              </h3>
              <p className="text-muted-foreground mb-6">
                With a 4.4-star rating from 476+ happy customers, we're committed to providing 
                exceptional service and quality products for your beloved pets.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-light-green to-secondary flex items-center justify-center">
                <span className="text-8xl">🐕</span>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-6 py-3 rounded-xl shadow-elevated font-bold">
                10+ Years
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
