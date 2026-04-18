import { Sparkles, Leaf, Gift } from "lucide-react";

const items = [
  {
    icon: Sparkles,
    title: "Signature spa pedicure",
    desc: "A slow, restorative ritual — warm soak, exfoliation, massage and finish.",
  },
  {
    icon: Leaf,
    title: "Safe & healthy nail care",
    desc: "Hospital-grade sanitation and breathable, low-tox polishes.",
  },
  {
    icon: Gift,
    title: "Considered pricing",
    desc: "Transparent rates, no upsell — and gift cards for someone you love.",
  },
];

const Highlights = () => {
  return (
    <section className="py-20 md:py-28 bg-foreground text-background">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {items.map((it) => (
            <div key={it.title} className="group">
              <div className="w-12 h-12 rounded-full border border-background/30 flex items-center justify-center mb-6 group-hover:border-accent group-hover:bg-accent/10 transition-colors">
                <it.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-display text-2xl mb-3">{it.title}</h3>
              <p className="text-sm text-background/70 leading-relaxed text-pretty">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
