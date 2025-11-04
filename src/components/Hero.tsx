import heroImage from "@/assets/energy-hero.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <img 
        src={heroImage} 
        alt="Energy sector innovation" 
        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
      />
      
      <div className="relative container py-24 md:py-32">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            The Future of Energy, Today
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8">
            Stay ahead with real-time insights on oil & gas, renewable energy, and decarbonization technologies shaping tomorrow's energy landscape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-all hover:scale-105">
              Explore Latest News
            </button>
            <button className="px-8 py-3 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 rounded-lg font-semibold hover:bg-primary-foreground/20 transition-all">
              Subscribe to Alerts
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
