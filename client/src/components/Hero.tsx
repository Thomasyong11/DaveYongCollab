import { Button } from "@/components/ui/button";
import heroImage from "@assets/stock_images/northern_ontario_hig_236b51d8.jpg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Connecting Vision, Policy, and Progress.
        </h1>
        <p className="text-xl md:text-2xl font-serif mb-10 text-white/90">
          ROFIC helps governments and investors coordinate infrastructure, permitting, 
          and partnerships for the Ring of Fire region.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg"
            onClick={() => scrollToSection('contact')}
            data-testid="button-partner-with-us"
          >
            Partner With Us
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('about')}
            className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20"
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
