import { Shield, Facebook, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="bg-background pt-20 pb-10 border-t border-border relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          
          {/* Brand Col */}
          <div>
            <a href="#home" className="flex items-center gap-3 mb-6 inline-flex">
              <Shield className="w-8 h-8 text-primary" strokeWidth={2.5} />
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-wider leading-none text-foreground">
                  Industrial Security
                </span>
                <span className="gold-text text-[10px] uppercase tracking-[0.2em] font-bold mt-1">
                  Security Services
                </span>
              </div>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Protecting People, Property & Peace of Mind. Professional security solutions tailored for your unique needs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-foreground font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">Nagpur<br/>Serving all surrounding areas</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a href="tel:9325375179" className="text-muted-foreground hover:text-primary transition-colors text-sm font-bold">
                    +91 93253 75179
                  </a>
                  <a href="tel:8087228263" className="text-muted-foreground hover:text-primary transition-colors text-sm font-bold">
                    +91 80872 28263
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:targetsecurityngp@gmail.com" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  targetsecurityngp@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} Industrial Security. All rights reserved.
          </p>
          <div className="text-muted-foreground text-sm font-semibold flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" /> Licensed & Insured in Nagpur
          </div>
        </div>
      </div>
    </footer>
  );
}
