import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, User, Calendar, MapPin, Heart } from "lucide-react";
import { StoredReview, GetReviewsResponse } from "@shared/api";

export function SubmittedReviews() {
  const [reviews, setReviews] = useState<StoredReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch("/api/reviews");
      const result: GetReviewsResponse = await response.json();

      if (result.success) {
        setReviews(result.reviews);
      } else {
        setError("Failed to load reviews");
      }
    } catch (err) {
      setError("Failed to load reviews");
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
        <p className="text-muted-foreground mt-2">
          Loading customer reviews...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">{error}</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">
          No customer reviews yet. Be the first to share your experience!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-foreground mb-2">
          Recent Customer Reviews
        </h3>
        <p className="text-muted-foreground">
          Real experiences from pet families who trusted us with their beloved
          companions
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {review.customerName}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Pet parent to {review.petName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  {renderStars(review.rating)}
                  <p className="text-xs text-muted-foreground mt-1">
                    {review.submittedAt}
                  </p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Pet Photo */}
              {review.photoUrl && (
                <div className="relative">
                  <img
                    src={review.photoUrl}
                    alt={`${review.petName} - ${review.petType}`}
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      // Hide image if it fails to load
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <Badge className="absolute bottom-2 left-2 bg-black/50 text-white">
                    📸 {review.petName}
                  </Badge>
                </div>
              )}

              {/* Pet Details */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{review.petType}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{review.transportRoute}</span>
                </div>
              </div>

              {/* Review Quote */}
              <div className="relative">
                <Quote className="w-6 h-6 text-muted-foreground/30 absolute -top-2 -left-1" />
                <p className="text-muted-foreground pl-6 italic">
                  "{review.reviewText}"
                </p>
              </div>

              {/* Customer Attribution */}
              <div className="pt-2 border-t border-border">
                <p className="text-sm font-medium text-foreground">
                  — {review.customerName}
                </p>
                <p className="text-xs text-muted-foreground">
                  Verified Dogument Pet Shipping Customer
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <Badge variant="secondary" className="text-sm">
          ✨ All reviews are from verified customers
        </Badge>
      </div>
    </div>
  );
}
