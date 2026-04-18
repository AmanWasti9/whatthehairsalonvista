import { ArrowUpRight } from "lucide-react";
import hairImg from "@/assets/service-hair.jpg";
import nailsImg from "@/assets/service-nails.jpg";
import facialImg from "@/assets/service-facial.jpg";
import barberImg from "@/assets/service-barber.jpg";

const services = [
  {
    n: "01",
    name: "Hair",
    desc: "Cuts, custom color, balayage, blowouts and treatments tailored to your hair story.",
    img: hairImg,
  },
  {
    n: "02",
    name: "Manicure & Pedicure",
    desc: "Signature spa pedicures and gel manicures with hand-finished detail.",
    img: nailsImg,
  },
  {
    n: "03",
    name: "Skin Care",
    desc: "Custom facials, brow shaping and waxing performed by licensed estheticians.",
    img: facialImg,
  },
  {
    n: "04",
    name: "Barber",
    desc: "Classic and modern men's cuts, beard sculpting, hot-towel finishes.",
    img: barberImg,
  },
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-8 mb-16 md:mb-24">
          <div className="md:col-span-4 animate-fade-up">
            <p className="eyebrow mb-4">What we offer</p>
          </div>
          <div className="md:col-span-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight text-balance">
              A full studio of <span className="display-italic text-accent">specialists</span>, under one warm roof.
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground text-pretty animate-fade-in" style={{ animationDelay: '0.4s' }}>
              From a precision cut to a quiet hour of skin care, every service
              is performed by a stylist who has chosen their craft as a calling.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((s, index) => (
            <a
              key={s.n}
              href="#price"
              className="group relative block overflow-hidden rounded-sm bg-card border border-border/60 hover:shadow-elegant transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${0.6 + index * 0.2}s` }}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs text-accent font-medium tracking-widest">{s.n}</span>
                  <ArrowUpRight className="w-4 h-4 text-foreground/60 transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="font-display text-2xl mb-2">{s.name}</h3>
                <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{s.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
