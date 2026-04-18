import { Phone, Gift } from "lucide-react";

const hours = [
  { day: "Sun", time: "Closed" },
  { day: "Mon", time: "Closed" },
  { day: "Tue — Sat", time: "9:30 — 6:30" },
];

const HoursGift = () => {
  return (
    <section className="section-padding bg-cream">
      <div className="container grid md:grid-cols-2 gap-6 lg:gap-8">
        {/* Hours */}
        <div className="bg-background border border-border/60 rounded-sm p-10 md:p-14 shadow-soft">
          <p className="eyebrow mb-4">Studio hours</p>
          <h3 className="font-display text-3xl md:text-4xl mb-8 text-balance">
            Stop by, or <span className="display-italic text-accent">reserve</span> your chair.
          </h3>
          <ul className="space-y-3 mb-10">
            {hours.map((h) => (
              <li key={h.day} className="flex items-baseline gap-4 text-base">
                <span className="font-medium w-28">{h.day}</span>
                <span className="flex-1 border-b border-dotted border-border" aria-hidden />
                <span className="font-display">{h.time}</span>
              </li>
            ))}
          </ul>
          <a
            href="tel:+17605551234"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Phone className="w-4 h-4" /> (760) 555-1234
          </a>
        </div>

        {/* Gift card */}
        <div className="relative overflow-hidden rounded-sm p-10 md:p-14 bg-gradient-gold text-background min-h-[320px] flex flex-col justify-between">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, hsl(var(--gold-soft) / 0.6), transparent 60%)",
            }}
            aria-hidden
          />
          <div className="relative">
            <p className="eyebrow text-background/70 mb-4">e-Gift cards</p>
            <h3 className="font-display text-3xl md:text-4xl mb-4 text-balance">
              The gift of an <span className="display-italic">unhurried</span> hour.
            </h3>
            <p className="text-background/85 max-w-md text-pretty">
              Send a beautifully presented digital gift card in any amount —
              redeemable for any service, any chair.
            </p>
          </div>
          <a
            href="#contact"
            className="relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background text-foreground text-sm font-medium w-fit hover:bg-foreground hover:text-background transition-colors mt-6"
          >
            <Gift className="w-4 h-4" /> Purchase a gift card
          </a>
        </div>
      </div>
    </section>
  );
};

export default HoursGift;
