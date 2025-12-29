import { motion } from "framer-motion";
import { Star, User } from "lucide-react";
import type { Review } from "@shared/schema";

interface ReviewCardProps {
  review: Review;
  index: number;
}

export function ReviewCard({ review, index }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-card border border-border/40 p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl hover:border-primary/20 transition-all duration-300 h-full flex flex-col relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500" />
      
      <div className="flex items-center gap-4 mb-4 relative z-10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground shadow-md shadow-primary/20">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-lg font-display">{review.name}</h4>
          <div className="flex gap-0.5 text-secondary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < review.rating ? "fill-current" : "text-muted-foreground/30 fill-transparent"}`}
              />
            ))}
          </div>
        </div>
      </div>
      
      <div className="relative z-10 flex-grow">
        <svg className="w-8 h-8 text-primary/20 mb-2 absolute -top-2 -left-2" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.01691 21L5.01691 18C5.01691 16.8954 5.91234 16 7.01691 16H10.0169C10.5692 16 11.0169 15.5523 11.0169 15V9C11.0169 8.44772 10.5692 8 10.0169 8H6.01691C5.46462 8 5.01691 8.44772 5.01691 9V11C5.01691 11.5523 4.56919 12 4.01691 12H3.01691V5H13.0169V15C13.0169 18.3137 10.3306 21 7.01691 21H5.01691Z" />
        </svg>
        <p className="text-muted-foreground italic pl-6 pt-1 leading-relaxed">
          "{review.content}"
        </p>
      </div>
      
      <div className="mt-4 pt-4 border-t border-border/40 text-xs text-muted-foreground/60 flex justify-between items-center">
        <span>Verified Customer</span>
        {review.date && (
          <span>{new Date(review.date).toLocaleDateString()}</span>
        )}
      </div>
    </motion.div>
  );
}
