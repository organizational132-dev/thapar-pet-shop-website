import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Rajesh Kumar",
      rating: 5,
      text: "Best pet shop in Patiala! They have everything my dog needs. Staff is very helpful and friendly. Highly recommended!",
      date: "2 weeks ago",
      pet: "🐕",
    },
    {
      name: "Priya Sharma",
      rating: 5,
      text: "Amazing variety of fish and aquarium supplies. The owner is very knowledgeable and gave great advice for my new tank setup.",
      date: "1 month ago",
      pet: "🐠",
    },
    {
      name: "Amit Singh",
      rating: 4,
      text: "Good collection of pet food brands. Prices are reasonable compared to online stores. In-store pickup is very convenient.",
      date: "3 weeks ago",
      pet: "🐱",
    },
    {
      name: "Neha Gupta",
      rating: 5,
      text: "My parrot loves the bird food from here! Great quality products and the staff really cares about animals.",
      date: "1 month ago",
      pet: "🦜",
    },
    {
      name: "Vikram Patel",
      rating: 4,
      text: "Been coming here for years. Consistent quality and service. They always stock what I need for my pets.",
      date: "2 months ago",
      pet: "🐕",
    },
    {
      name: "Sunita Kaur",
      rating: 5,
      text: "Found rare dog accessories that weren't available anywhere else. Thank you Thapar Pet Shop!",
      date: "3 weeks ago",
      pet: "🐩",
    },
  ];

  const overallRating = 4.4;
  const totalReviews = 476;

  return (
    <section id="reviews" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Customer Reviews
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            What Pet Parents Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Join hundreds of satisfied customers who trust us with their pet care needs.
          </p>
        </div>

        {/* Overall Rating Card */}
        <div className="bg-card rounded-2xl p-8 shadow-card mb-12 max-w-md mx-auto text-center">
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-8 h-8 ${
                  i < Math.floor(overallRating)
                    ? "fill-golden text-golden"
                    : "fill-golden/30 text-golden/30"
                }`}
              />
            ))}
          </div>
          <div className="text-5xl font-bold text-foreground mb-2">{overallRating}</div>
          <p className="text-muted-foreground">
            Based on <span className="font-semibold text-foreground">{totalReviews}</span> reviews
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-soft card-hover relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />

              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-2xl">
                  {review.pet}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{review.name}</h4>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "fill-golden text-golden"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-muted-foreground mb-4 leading-relaxed">
                "{review.text}"
              </p>

              {/* Date */}
              <p className="text-sm text-muted-foreground/70">{review.date}</p>
            </div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/place/Thapar+Pet+Shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            See all reviews on Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
