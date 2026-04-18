const groups = [
  {
    title: "Hair",
    items: [
      { name: "Women's Cut & Style", price: "$65+" },
      { name: "Men's Cut", price: "$35+" },
      { name: "Single Process Color", price: "$85+" },
      { name: "Balayage / Highlights", price: "$160+" },
      { name: "Blow Dry & Style", price: "$45+" },
      { name: "Keratin Treatment", price: "$220+" },
    ],
  },
  {
    title: "Nails & Skin",
    items: [
      { name: "Signature Manicure", price: "$28" },
      { name: "Spa Pedicure", price: "$45" },
      { name: "Gel Manicure", price: "$40" },
      { name: "Custom Facial", price: "$75+" },
      { name: "Brow Shaping", price: "$18" },
      { name: "Waxing", price: "from $12" },
    ],
  },
];

const PriceList = () => {
  return (
    <section id="price" className="section-padding bg-background">
      <div className="container">
        <div className="text-center mb-16 md:mb-20">
          <p className="eyebrow mb-4">Price list</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight text-balance">
            Honest, considered <span className="display-italic text-accent">pricing</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 max-w-5xl mx-auto">
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-2xl mb-6 pb-3 border-b border-border/70 flex items-baseline justify-between">
                <span>{g.title}</span>
                <span className="text-accent text-sm">— 0{groups.indexOf(g) + 1}</span>
              </h3>
              <ul className="space-y-4">
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-baseline gap-3">
                    <span className="text-foreground">{it.name}</span>
                    <span className="flex-1 border-b border-dotted border-border" aria-hidden />
                    <span className="font-display text-lg">{it.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-12 max-w-md mx-auto">
          Prices vary with hair length and density. Final quotes are confirmed during
          your complimentary consultation.
        </p>
      </div>
    </section>
  );
};

export default PriceList;
