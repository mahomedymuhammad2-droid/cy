import { motion } from "framer-motion";
import { useReviews, useCreateReview } from "@/hooks/use-reviews";
import { ReviewCard } from "@/components/ReviewCard";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertReviewSchema } from "@shared/schema";
import { Star, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

// Add some defaults for the form since schema omits them
const formSchema = insertReviewSchema.extend({
  rating: z.coerce.number().min(1).max(5),
});

type FormData = z.infer<typeof formSchema>;

export default function Reviews() {
  const { data: reviews, isLoading } = useReviews();
  const { mutate, isPending } = useCreateReview();
  const { toast } = useToast();
  const [hoverRating, setHoverRating] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: 5,
      name: "",
      content: "",
    },
  });

  const onSubmit = (data: FormData) => {
    mutate(data, {
      onSuccess: () => {
        toast({
          title: "Thank you!",
          description: "Your review has been submitted successfully.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-muted/20">
      <div className="bg-white pb-12 pt-12 border-b border-border/50">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold text-foreground mb-4"
          >
            Client Testimonials
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See why homeowners in Durban trust Magic Worx Restorations with their properties.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Reviews Grid */}
          <div className="lg:col-span-2">
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {reviews?.map((review, i) => (
                  <ReviewCard key={review.id} review={review} index={i} />
                ))}
                {(!reviews || reviews.length === 0) && (
                   <div className="col-span-full text-center py-12 text-muted-foreground">
                     No reviews yet. Be the first to leave one!
                   </div>
                )}
              </div>
            )}
          </div>

          {/* Submission Form */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-card p-8 rounded-2xl shadow-lg border border-border sticky top-28"
            >
              <h3 className="text-2xl font-bold font-display mb-2">Leave a Review</h3>
              <p className="text-muted-foreground mb-6 text-sm">
                Share your experience with Magic Worx. We value your feedback!
              </p>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1">Your Name</label>
                  <input
                    {...form.register("name")}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="John Doe"
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => form.setValue("rating", star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-8 h-8 ${
                            star <= (hoverRating || form.watch("rating")) 
                              ? "fill-secondary text-secondary" 
                              : "text-muted-foreground/30 fill-transparent"
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Your Review</label>
                  <textarea
                    {...form.register("content")}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    placeholder="Tell us about your experience..."
                  />
                  {form.formState.errors.content && (
                    <p className="text-red-500 text-xs mt-1">{form.formState.errors.content.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full py-3 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Submit Review
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
