import { motion } from "framer-motion";
import { Paintbrush, Wrench, Hammer, Ruler, Zap, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: Paintbrush,
      title: "Internal Painting",
      description: "Professional internal painting services that transform your living spaces. We handle everything from wall preparation to the final coat.",
      features: ["Color consultation", "Crack filling & wall repair", "Texture painting", "Ceiling painting", "Trim & molding"]
    },
    {
      icon: Wrench,
      title: "General Maintenance",
      description: "Comprehensive home maintenance to keep your property in top condition. We fix the small things before they become big problems.",
      features: ["Plumbing fixes", "Electrical repairs", "Door & window repair", "Gutter cleaning", "General upkeep"]
    },
    {
      icon: Hammer,
      title: "Home Renovations",
      description: "Complete home renovation services tailored to your vision. Whether it's a single room or a full house makeover.",
      features: ["Kitchen remodeling", "Bathroom upgrades", "Room additions", "Flooring installation", "Custom carpentry"]
    },
    {
      icon: Ruler,
      title: "Waterproofing",
      description: "Expert waterproofing solutions to protect your home from moisture damage and leaks.",
      features: ["Roof waterproofing", "Foundation sealing", "Bathroom waterproofing", "Damp proofing", "Leak detection"]
    },
    {
      icon: Zap,
      title: "Electrical Services",
      description: "Qualified electrical services for your home improvement needs.",
      features: ["Lighting installation", "Outlet repair", "Wiring upgrades", "Safety inspections", "Fixture installation"]
    },
    {
      icon: ShieldCheck,
      title: "Roofing Services",
      description: "Professional roofing services including repair, maintenance, and cleaning.",
      features: ["Roof painting", "Tile replacement", "Leak repair", "Roof cleaning", "Structural repair"]
    }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-primary py-16 md:py-24 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-6"
          >
            Our Services
          </motion.h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Comprehensive home improvement solutions delivered with quality and care.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="p-8">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-2xl font-bold font-display mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 h-20">{service.description}</p>
                
                <div className="space-y-3 pt-6 border-t border-border/50">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-muted/30 p-4 text-center border-t border-border">
                <Link href="/contact">
                  <span className="text-primary font-bold text-sm uppercase tracking-wide cursor-pointer hover:underline">Request Quote</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Banner */}
        <div className="mt-24 bg-foreground rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -ml-16 -mb-16" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Don't See What You're Looking For?
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              We offer a wide range of custom home improvement solutions. Contact us to discuss your specific needs.
            </p>
            <Link href="/contact">
              <button className="px-8 py-4 bg-white text-foreground hover:bg-primary hover:text-white rounded-full font-bold text-lg transition-all duration-300">
                Contact Us Today
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
