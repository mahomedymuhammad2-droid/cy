import { motion } from "framer-motion";
import { CheckCircle, Users, Trophy, Target } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-muted/30 py-16 md:py-24 mb-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6"
          >
            About Magic Worx
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in home improvement across Durban, Phoenix, Umhlanga to Ballito (including Salt Rock), Westville, Pinetown, Kloof, PMB, Chatsworth, Amanzimtoti, Port Shepstone, and Margate.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-display font-bold mb-6">Building Relationships, Not Just Homes</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p className="mb-4">
                Magic Worx Restorations is here to help Homeowners in Durban and surrounding areas to build their dreams and ideas into realities.
              </p>
              <p className="mb-4">
                Trust the name that hundreds of Homeowners throughout the years have trusted to service them in their home improvement needs. Call today and let Magic Worx Restorations show you quality!
              </p>
              <p>
                We not only reconstruct homes, we build long lasting relationships. Reconstructing your home should be enjoyable and exciting experience. NOT A STRESS.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-3xl transform rotate-3" />
            {/* Painter working detailed shot */}
            <img 
              src="https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=2070&auto=format&fit=crop" 
              alt="Professional Painter" 
              className="relative rounded-2xl shadow-xl w-full"
            />
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            {
              icon: Target,
              title: "Quality",
              desc: "Always deliver quality work effectively and efficiently.",
              color: "bg-blue-600"
            },
            {
              icon: Trophy,
              title: "Excellence",
              desc: "Always exceed the Homeowner's expectations with nothing but the best service.",
              color: "bg-blue-500"
            },
            {
              icon: Users,
              title: "Experience",
              desc: "Always provide a pleasant and worry free experience.",
              color: "bg-blue-400"
            },
            {
              icon: CheckCircle,
              title: "Trust",
              desc: "Trust the name that hundreds of homeowners have relied on.",
              color: "bg-blue-700"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card p-8 rounded-2xl border border-border/50 hover:shadow-lg transition-all"
            >
              <div className={`w-12 h-12 ${item.color} text-white rounded-xl flex items-center justify-center mb-6`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
