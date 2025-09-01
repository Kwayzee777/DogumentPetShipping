import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Camera } from "lucide-react";
import { StoredReview, GetReviewsResponse } from "@shared/api";

export function HappyPetsSection() {
  const [reviews, setReviews] = useState<StoredReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/api/reviews");
        if (response.ok) {
          const data: GetReviewsResponse = await response.json();
          if (data.success) {
            setReviews(data.reviews);
          }
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Create an array that combines real reviews with placeholder boxes
  const displayItems = () => {
    const items: (StoredReview | null)[] = [...reviews];

    // Fill remaining slots with placeholders up to 8 items
    while (items.length < 8) {
      items.push(null);
    }

    return items.slice(0, 8); // Show maximum 8 items
  };

  if (loading) {
    return (
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Happy Pets, Happy Families
            </h2>
            <p className="text-xl text-muted-foreground">
              Photos shared by our customers during and after their pet's
              journey
            </p>
          </div>
          <div className="text-center">Loading customer photos...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            Happy Pets, Happy Families
          </h2>
          <p className="text-xl text-muted-foreground">
            Photos shared by our customers during and after their pet's journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayItems().map((review, i) => (
            <Card key={i} className="overflow-hidden">
              {review ? (
                // Real review with photo, rating, and text
                <>
                  <div className="aspect-square overflow-hidden">
                    {review.photoUrl ? (
                      <img
                        src={review.photoUrl}
                        alt={`${review.petName} - ${review.petType}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to placeholder if image fails to load
                          e.currentTarget.style.display = "none";
                          e.currentTarget.nextElementSibling!.style.display =
                            "flex";
                        }}
                      />
                    ) : null}
                    {/* Fallback placeholder */}
                    <div
                      className={`aspect-square bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center ${!review.photoUrl ? "" : "hidden"}`}
                    >
                      <Camera className="w-12 h-12 text-blue-400" />
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className={`w-3 h-3 ${
                            j < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-2">
                      "{review.reviewText}"
                    </p>
                    <p className="text-xs font-medium text-foreground">
                      {review.petName} - {review.petType}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      by {review.customerName}
                    </p>
                  </CardContent>
                </>
              ) : (
                // Placeholder box
                <>
                  <div className="aspect-square bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Camera className="w-12 h-12 text-blue-400" />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, j) => (
                        <Star
                          key={j}
                          className="w-3 h-3 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Share your pet's journey photos with us!
                    </p>
                  </CardContent>
                </>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            onClick={() => {
              document
                .getElementById("share-experience")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Camera className="w-5 h-5 mr-2" />
            Share Your Pet's Photo
          </Button>
        </div>
      </div>
    </section>
  );
}
