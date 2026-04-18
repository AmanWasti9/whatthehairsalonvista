import { ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero-portrait.jpg";

const Hero = () => {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden">
      {/* Soft warm gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-warm -z-10" aria-hidden />
      <div
        className="absolute -top-20 -right-20 w-[480px] h-[480px] rounded-full opacity-30 blur-3xl -z-10"
        style={{ background: "radial-gradient(circle, hsl(var(--gold) / 0.5), transparent 70%)" }}
        aria-hidden
      />

      <div className="container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 animate-fade-up">
            <p className="eyebrow mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>Vista, California · Est. 2014</p>
            <h1 className="font-display text-[2.75rem] sm:text-6xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-balance animate-fade-up" style={{ animationDelay: '0.4s' }}>
              Hair, skin <span className="display-italic text-accent">&</span>
              <br />
              quiet luxury.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground text-pretty leading-relaxed animate-fade-in" style={{ animationDelay: '0.6s' }}>
              A boutique salon for women and men — thoughtful cuts, custom color,
              skin care and barbering, performed by specialists who treat every
              chair like the only one.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.8s' }}>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-foreground text-background text-sm font-medium tracking-wide hover:bg-accent hover:text-accent-foreground transition-all duration-500"
              >
                Book an appointment
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-foreground/20 text-sm font-medium hover:border-foreground transition-colors"
              >
                Explore services
              </a>
            </div>

            <div className="mt-14 flex items-center gap-8 text-sm animate-fade-in" style={{ animationDelay: '1s' }}>
              <div>
                <div className="font-display text-2xl text-accent">10+</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider mt-1">Years open</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-display text-2xl text-accent">5.0</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider mt-1">★★★★★ rated</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="font-display text-2xl text-accent">4</div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider mt-1">Specialists</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-elegant">
              <img
                src={heroImg}
                alt="Editorial portrait — sleek styled hair with warm golden lighting"
                className="w-full h-full object-cover"
                width={1080}
                height={1350}
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-background border border-border px-5 py-4 rounded-sm shadow-soft hidden sm:block animate-fade-up" style={{ animationDelay: '1.2s' }}>
              <p className="eyebrow mb-1">Today</p>
              <p className="font-display text-base">Open · 9:30 — 6:30</p>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 md:mt-32 border-y border-border/60 py-6 overflow-hidden animate-fade-in" style={{ animationDelay: '1.4s' }}>
        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center text-2xl md:text-3xl font-display text-foreground/70">
              <span>Hair Stylist</span>
              <span className="text-accent">✦</span>
              <span className="display-italic">Barber</span>
              <span className="text-accent">✦</span>
              <span>Skin Care</span>
              <span className="text-accent">✦</span>
              <span className="display-italic">Color Specialist</span>
              <span className="text-accent">✦</span>
              <span>Manicure & Pedicure</span>
              <span className="text-accent">✦</span>
              <span className="display-italic">Waxing</span>
              <span className="text-accent">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
