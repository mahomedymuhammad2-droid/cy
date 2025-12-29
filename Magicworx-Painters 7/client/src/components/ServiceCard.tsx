import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  delay?: number;
  features: string[];
}

export function ServiceCard({ title, description, icon: Icon, delay = 0, features }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group bg-card hover:bg-background border border-border/50 hover:border-primary/50 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col h-full"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/5 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center mb-6 transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-primary/30 group-hover:-translate-y-1">
        <Icon className="w-8 h-8" />
      </div>
      
      <h3 className="text-2xl font-bold font-display text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
        {description}
      </p>

      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
            <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Link href="/contact">
        <button className="flex items-center gap-2 text-primary font-bold group-hover:translate-x-1 transition-transform cursor-pointer">
          Learn More <ArrowRight className="w-4 h-4" />
        </button>
      </Link>
    </motion.div>
  );
}
