import { Star } from "lucide-react";

const reviews = [
  {
    name: "Cristina P.",
    place: "San Diego, CA",
    text: "Wow, check out this new salon in Vista — What The Hair! I love this place and everyone is so friendly and skilled. The pedicure was the best I've had in years.",
  },
  {
    name: "Marcus T.",
    place: "Vista, CA",
    text: "Best men's cut on this side of the 5. They actually listen, they take their time, and the hot towel finish is non-negotiable now.",
  },
  {
    name: "Yumi K.",
    place: "Carlsbad, CA",
    text: "My balayage came out exactly how I had pictured it — the colorist consulted with me for 20 minutes before even mixing. Worth every dollar.",
  },
];

const Reviews = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Reviews</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight text-balance">
            From our <span className="display-italic text-accent">regulars</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="bg-cream border border-border/40 rounded-sm p-8 flex flex-col gap-5 hover:shadow-soft transition-shadow"
            >
              <div className="flex gap-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="font-display text-xl leading-snug text-pretty flex-1">
                "{r.text}"
              </blockquote>
              <figcaption className="text-sm border-t border-border/60 pt-4">
                <div className="font-medium">{r.name}</div>
                <div className="text-muted-foreground text-xs mt-0.5">{r.place}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
