import { motion } from "framer-motion";
import { ArrowRight, Paintbrush, Hammer, Wrench, Star } from "lucide-react";
import { Link } from "wouter";
import { ServiceCard } from "@/components/ServiceCard";
import { ReviewCard } from "@/components/ReviewCard";
import { useReviews } from "@/hooks/use-reviews";

import stockImage from '@assets/stock_images/professional_house_p_408bbdab.jpg'

export default function Home() {
  const { data: reviews } = useReviews();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          {/* Interior wall painting professional */}
          <img 
            src={stockImage} 
            alt="Professional painting service"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-2xl text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6 text-secondary">
                <Star className="w-4 h-4 fill-current" />
                <span>Trusted by Hundreds of Homeowners</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-blue-500">
                Building Dreams Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Realities</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg">
                Magic Worx Restorations provides premium painting and maintenance services in Durban, Phoenix, Umhlanga to Ballito, Westville, Pinetown, Kloof, PMB, Chatsworth, Amanzimtoti, Port Shepstone, and Margate. 
                Experience quality, efficiency, and worry-free home renovation.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-lg shadow-xl shadow-primary/30 hover:transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                    Get a Free Quote <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <Link href="/services">
                  <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-full font-bold text-lg hover:transform hover:-translate-y-1 transition-all duration-300">
                    Our Services
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-secondary/20 rounded-3xl transform -rotate-3" />
              {/* Professional painter at work */}
              <img 
                src="https://images.unsplash.com/photo-1595844730298-b960ff98fee0?q=80&w=2070&auto=format&fit=crop"
                alt="Professional Painter at Work" 
                className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-border/50 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <Star className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <p className="font-bold text-2xl font-display text-foreground">5.0</p>
                    <p className="text-sm text-muted-foreground">Average Rating</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Mission</h4>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                Not A Stress, But An Experience
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                We believe reconstructing your home should be an enjoyable and exciting experience. 
                Our mission is to always deliver quality work effectively and efficiently, 
                exceeding your expectations with nothing but the best service.
              </p>
              
              <div className="space-y-4">
                {[
                  "Quality work delivered effectively",
                  "Exceeding homeowner expectations",
                  "Building long-lasting relationships",
                  "Pleasant and worry-free experience"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                    <span className="font-medium text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">Our Expertise</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive home improvement solutions tailored to your needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Internal Painting"
              description="Transform your living spaces with our professional internal painting services. We use premium paints and meticulous preparation for a flawless finish."
              icon={Paintbrush}
              delay={0.1}
              features={["Color Consultation", "Wall Preparation", "Premium Paints", "Clean-up Included"]}
            />
            <ServiceCard 
              title="General Maintenance"
              description="Keep your home in perfect condition with our general maintenance services. From minor repairs to regular upkeep, we handle it all."
              icon={Wrench}
              delay={0.2}
              features={["Repairs", "Installations", "Preventative Care", "Emergency Fixes"]}
            />
            <ServiceCard 
              title="Home Improvements"
              description="Ready for a change? Our renovation team brings your vision to life, enhancing both the value and beauty of your property."
              icon={Hammer}
              delay={0.3}
              features={["Renovations", "Remodeling", "Upgrades", "Custom Projects"]}
            />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground">Don't just take our word for it.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews?.slice(0, 3).map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
            {/* Fallback/Featured reviews if API returns empty */}
            {(!reviews || reviews.length === 0) && (
              <>
                <ReviewCard 
                  review={{
                    id: 991,
                    name: "ickyle Pillay",
                    rating: 5,
                    content: "Haroon and team did a great job at my premises for internal painting and general maintenance. Lots of advice which he guided us through throughout the job. Well done boys!",
                    date: new Date('2023-09-15')
                  }}
                  index={0}
                />
                <ReviewCard 
                  review={{
                    id: 992,
                    name: "Rehaan Shaik",
                    rating: 5,
                    content: "Thank you Haroon and team for the great work done at my place. Haroon was on-site all the time, he kept me updated on all work being done. Very professional.",
                    date: new Date('2023-10-02')
                  }}
                  index={1}
                />
              </>
            )}
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/reviews">
              <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
                View All Reviews
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Transform Your Home?</h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Get in touch with us today for a free consultation and quote. Let's make your dream home a reality.
          </p>
          <Link href="/contact">
            <button className="px-10 py-5 bg-white text-primary rounded-full font-bold text-xl shadow-xl hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:-translate-y-1">
              Contact Us Now
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
