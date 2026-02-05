import { Star, Quote } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      name: "Sirat Kaur",
      rating: 5,
      text: "The training covered all the essentials like sit, stay, come, and loose-leash walking. I also received valuable tips for house training and handling common behavior issues. I highly recommend Thapar Dog Training to any pet parent looking for effective and compassionate training.",
      date: "3 weeks ago",
      pet: "🐕",
    },
    {
      name: "Harshveer Singh",
      rating: 5,
      text: "Excellent dog training centre! They transformed my dog into a calm and well-behaved pet. The trainer is very knowledgeable and makes training fun. My dog genuinely enjoyed every session.",
      date: "1 month ago",
      pet: "🐕",
    },
    {
      name: "Baljeet Mann",
      rating: 5,
      text: "We are highly satisfied with our dog’s behavior after just 10 days of training. I am very thankful to the entire team for their dedication and effort. Worth every rupee spent.",
      date: "2 months ago",
      pet: "🐕",
    },
    {
      name: "Shwait Misri",
      rating: 5,
      text: "Totally satisfied with the dog training services. I’m glad I chose this place for my pet. Thank you Rishi brother for your dedication and professional approach.",
      date: "1 month ago",
      pet: "🐕",
    },
    {
      name: "Gurjot Brar",
      rating: 5,
      text: "My dog’s behavior has completely changed after training here. He now obeys commands and has become much more disciplined and confident. The experience with Mr. Rishi Thapar was excellent and absolutely worth it.",
      date: "2 months ago",
      pet: "🐕",
    },
    {
      name: "Neha Arora",
      rating: 4,
      text: "Very good dog training support and honest guidance. The behavior consultation helped us understand our dog better and improve daily routines.",
      date: "3 weeks ago",
      pet: "🐶",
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
            Trusted Dog Training Experience
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from pet parents who’ve seen positive behavior changes in their dogs.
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
            href="https://www.google.com/maps/place/Thapar+Pet+Shop/@30.3480865,76.385756,15z/data=!4m6!3m5!1s0x3910291f461023a1:0xed357c6c0ea4c9c0!8m2!3d30.3432435!4d76.3925537!16s%2Fg%2F11p623bk35?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            See all training reviews on Google Maps →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
