import salonImg from "@/assets/salon-interior.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-cream">
      <div className="container grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1 relative">
          <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-elegant">
            <img
              src={salonImg}
              alt="Inside the What The Hair studio — warm wood, brass and natural light"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-8 -right-8 hidden md:flex w-40 h-40 rounded-full bg-foreground text-background items-center justify-center text-center p-6 shadow-elegant">
            <span className="font-display text-sm leading-tight">
              Boutique <span className="display-italic text-accent">since</span> 2014
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <p className="eyebrow mb-4">About the studio</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] tracking-tight text-balance">
            A neighborhood salon with a <span className="display-italic text-accent">quiet</span> obsession for craft.
          </h2>
          <p className="mt-6 text-muted-foreground text-pretty leading-relaxed">
            We opened the doors of What The Hair? in Vista, California with a
            simple idea — that a salon should feel as considered as the work
            performed inside it. Today our specialists in hair, color, skin and
            barbering serve a small, devoted community of clients who book us
            again and again.
          </p>
          <p className="mt-4 text-muted-foreground text-pretty leading-relaxed">
            Walk-ins are welcomed when chairs are open. Appointments are gently
            preferred.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border/70 pt-8">
            <div>
              <p className="font-display text-3xl text-accent">100%</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Licensed</p>
            </div>
            <div>
              <p className="font-display text-3xl text-accent">2k+</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Happy clients</p>
            </div>
            <div>
              <p className="font-display text-3xl text-accent">4.9</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Avg rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
