import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-ring rounded-md flex items-center justify-center">
                <span className="text-primary font-bold text-lg">R</span>
              </div>
              <span className="text-xl font-bold">ROFIC</span>
            </div>
            <p className="font-serif text-primary-foreground/80">
              Ring of Fire Infrastructure Consultants—connecting vision, policy, and progress 
              for Northern Ontario's critical mineral development.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  data-testid="footer-link-about"
                >
                  About ROFIC
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  data-testid="footer-link-services"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('partners')}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  data-testid="footer-link-partners"
                >
                  Partner Network
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-ring" />
                <a href="mailto:info@rofic.ca" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  info@rofic.ca
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-ring" />
                <a href="tel:+16475551234" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  +1 (647) 555-1234
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-ring mt-1" />
                <span className="text-primary-foreground/80">
                  Northern Ontario<br />Canada
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/70">
            © {new Date().getFullYear()} ROFIC - Ring of Fire Infrastructure Consultants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
