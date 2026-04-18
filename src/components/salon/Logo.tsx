const Logo = ({ className = "" }: { className?: string }) => (
  <a href="#top" className={`flex items-baseline gap-1 ${className}`} aria-label="What The Hair home">
    <span className="font-display font-semibold text-xl md:text-2xl tracking-tight text-foreground">
      What
    </span>
    <span className="display-italic text-xl md:text-2xl text-accent">the</span>
    <span className="font-display font-semibold text-xl md:text-2xl tracking-tight text-foreground">
      Hair
      <span className="text-accent">.</span>
    </span>
  </a>
);

export default Logo;
