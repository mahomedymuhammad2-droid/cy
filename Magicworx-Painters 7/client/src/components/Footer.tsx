import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold font-display text-white mb-1">Magic Worx Restorations</h3>
              <p className="text-white/60 text-sm tracking-wider">BUILDING DREAMS INTO REALITY</p>
            </div>
            <p className="text-white/70 leading-relaxed">
              Building dreams and ideas into realities. We don't just reconstruct homes, 
              we build long-lasting relationships with our clients.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold font-display text-white mb-6">Service Areas</h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Durban, Phoenix, Umhlanga to Ballito (Salt Rock), Westville, Pinetown, Kloof, PMB, Chatsworth, Amanzimtoti, Port Shepstone, Margate.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center text-white transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-display text-white mb-6">Contact Info</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-white/70">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span>Durban, South Africa<br />and surrounding areas</span>
              </li>
              <li className="flex items-center gap-4 text-white/70">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+27 12 345 6789</span>
              </li>
              <li className="flex items-center gap-4 text-white/70">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>info@magicworx.co.za</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold font-display text-white mb-6">Business Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-white/70">
                <Clock className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white">Every Day</p>
                  <p>7:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-white/80 font-medium">
                "Not just a service, but a worry-free experience."
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© {new Date().getFullYear()} Magic Worx Restorations. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
