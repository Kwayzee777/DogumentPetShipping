import { Header } from "@/components/Header";
import { ReviewUploadForm } from "@/components/ReviewUploadForm";
import { SubmittedReviews } from "@/components/SubmittedReviews";
import { HappyPetsSection } from "@/components/HappyPetsSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Star,
  Quote,
  Heart,
  CheckCircle,
  MapPin,
  Phone,
  Calendar,
  Users,
  Award,
  ThumbsUp,
  MessageSquare,
  Camera,
} from "lucide-react";

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              ⭐ 4.9/5 Rating • 1,200+ Reviews
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Customer Testimonials
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Read what pet families across America are saying about their
              experience with Dogument Pet Shipping. Real stories from real
              customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg px-8 py-3"
                onClick={() => {
                  document
                    .getElementById("share-experience")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Share Your Story
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-3"
                asChild
              >
                <Link to="/contact">Get Your Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Review Summary */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-16">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-yellow-500" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">
                    4.9/5
                  </CardTitle>
                  <p className="text-muted-foreground">Average Rating</p>
                </CardHeader>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">
                    1,200+
                  </CardTitle>
                  <p className="text-muted-foreground">Customer Reviews</p>
                </CardHeader>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ThumbsUp className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">
                    98%
                  </CardTitle>
                  <p className="text-muted-foreground">Would Recommend</p>
                </CardHeader>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">
                    10,000+
                  </CardTitle>
                  <p className="text-muted-foreground">Happy Pets</p>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <SubmittedReviews />
        </div>
      </section>

      {/* Customer Photos Section */}
      <HappyPetsSection />

      {/* Share Your Story Form */}
      <section id="share-experience" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Share Your Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Help other pet families by sharing your story and uploading a
              photo of your pet. Your review helps us improve and helps others
              make informed decisions.
            </p>
          </div>

          <ReviewUploadForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src="https://i.imgur.com/1zdekaj.png"
                    alt="Dogument Pet Shipping Logo"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "https://i.imgur.com/1zdekaj.jpg";
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">
                    Dogument Pet Shipping
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Professional Pet Transport
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Dogument Pet Shipping - your trusted nationwide pet transport
                service dedicated to the safe and comfortable relocation of your
                beloved pets.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Air Transport</li>
                <li>Ground Transport</li>
                <li>Door-to-Door Service</li>
                <li>Pet Relocation</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>About Us</li>
                <li>Safety Standards</li>
                <li>Testimonials</li>
                <li>Careers</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Contact Us</li>
                <li>Track Your Pet</li>
                <li>FAQ</li>
                <li>Emergency Support</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>
              &copy; 2024 Dogument Pet Shipping. All rights reserved. Licensed
              pet transport professionals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
