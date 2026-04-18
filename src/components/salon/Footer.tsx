import { Instagram, Facebook, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background pt-20 md:pt-28 pb-10">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-7">
            <p className="eyebrow text-background/60 mb-6">Visit us</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight text-balance">
              We'd love to <span className="display-italic text-accent">see you</span> in the chair.
            </h2>
            <a
              href="tel:+17605551234"
              className="group mt-8 inline-flex items-center gap-3 text-2xl md:text-3xl font-display hover:text-accent transition-colors"
            >
              (760) 555-1234
              <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-10">
            <div>
              <p className="eyebrow text-background/60 mb-4">Studio</p>
              <ul className="space-y-3 text-sm text-background/85">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span>205 S Melrose Dr<br />Suite 105, Vista, CA 92081</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span>(760) 555-1234</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                  <span>hello@whatthehair.com</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow text-background/60 mb-4">Follow</p>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="mailto:hello@whatthehair.com" aria-label="Email" className="w-10 h-10 rounded-full border border-background/30 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-accent-foreground transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <p className="eyebrow text-background/60 mt-8 mb-4">Hours</p>
              <p className="text-sm text-background/85 leading-relaxed">
                Sun – Mon · Closed<br />
                Tue – Sat · 9:30 — 6:30
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/15 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <Logo className="[&>span]:!text-background [&>span:nth-child(2)]:!text-accent [&>span:last-child>span]:!text-accent" />
          <p className="text-xs text-background/50">
            © {new Date().getFullYear()} What The Hair Salon · Crafted with care in Vista, CA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
