import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Plane,
  Truck,
  Home,
  Clock,
  Shield,
  Heart,
  CheckCircle,
  Star,
  MapPin,
  Phone,
  DollarSign,
  Calendar,
  Users,
  Globe,
  Package,
  Thermometer,
  Camera,
  Headphones,
} from "lucide-react";

export default function Services() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Comprehensive Pet Transport Solutions
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Our Pet Transport Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Professional, safe, and reliable pet transport services across all
              50 states. From air transport to ground shipping, we have the
              perfect solution for your pet's journey.
            </p>
            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link to="/contact">Get Custom Quote</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Choose Your Transport Method
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every pet is unique, and so are their travel needs. Select the
              service that best fits your timeline and budget.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Air Transport */}
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Air Transport</CardTitle>
                <p className="text-muted-foreground">
                  Fast, safe air travel for long distances
                </p>
                <div className="text-3xl font-bold text-primary mt-4">
                  $500 - $1,500
                </div>
                <p className="text-sm text-muted-foreground">
                  Starting price varies by distance
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">IATA certified carriers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Pre-flight health checks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Airport pickup & delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">
                      Same-day or next-day arrival
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">
                      Climate-controlled cargo holds
                    </span>
                  </div>
                </div>
                <Button className="w-full">Choose Air Transport</Button>
                <p className="text-xs text-muted-foreground">
                  Best for: Long distances (800+ miles), time-sensitive moves
                </p>
              </CardContent>
            </Card>

            {/* Ground Transport */}
            <Card className="border-2 hover:border-primary transition-colors border-primary">
              <CardHeader className="text-center">
                <Badge className="mb-2">Most Popular</Badge>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Ground Transport</CardTitle>
                <p className="text-muted-foreground">
                  Comfortable road travel with regular stops
                </p>
                <div className="text-3xl font-bold text-primary mt-4">
                  $300 - $800
                </div>
                <p className="text-sm text-muted-foreground">
                  Starting price varies by distance
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Climate-controlled vehicles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">
                      Regular comfort & potty stops
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Real-time GPS tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Photo/video updates</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Certified pet care drivers</span>
                  </div>
                </div>
                <Button className="w-full">Choose Ground Transport</Button>
                <p className="text-xs text-muted-foreground">
                  Best for: Most distances, cost-effective, senior pets
                </p>
              </CardContent>
            </Card>

            {/* Door-to-Door */}
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Door-to-Door Premium</CardTitle>
                <p className="text-muted-foreground">
                  White-glove service from home to home
                </p>
                <div className="text-3xl font-bold text-primary mt-4">
                  $400 - $1,200
                </div>
                <p className="text-sm text-muted-foreground">
                  Premium service pricing
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Home pickup & delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Flexible scheduling</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">
                      Personal pet care specialist
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Hourly updates & photos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Direct, non-stop transport</span>
                  </div>
                </div>
                <Button className="w-full">Choose Premium Service</Button>
                <p className="text-xs text-muted-foreground">
                  Best for: Luxury experience, anxious pets, convenience
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              How Our Service Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple, transparent process from quote to delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Quote</h3>
              <p className="text-muted-foreground">
                Submit your transport details online or call us. Receive a
                personalized quote within 2 hours.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Book & Prepare</h3>
              <p className="text-muted-foreground">
                Secure your dates and receive preparation instructions including
                health certificates and carrier requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Transport Day</h3>
              <p className="text-muted-foreground">
                Our certified specialist picks up your pet and begins the
                journey with real-time tracking and updates.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                4
              </div>
              <h3 className="text-xl font-semibold mb-3">Safe Delivery</h3>
              <p className="text-muted-foreground">
                Your pet arrives safely at their destination, ready to settle
                into their new home with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Additional Services & Features
            </h2>
            <p className="text-xl text-muted-foreground">
              Extra care options to ensure your pet's comfort and your peace of
              mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Live Tracking & Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Real-time GPS tracking with photo and video updates every 4-6
                  hours during transport.
                </p>
                <Badge variant="secondary">Included with all services</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Thermometer className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Climate Control</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Temperature and humidity controlled environment to keep your
                  pet comfortable year-round.
                </p>
                <Badge variant="secondary">Standard feature</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Headphones className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>24/7 Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Round-the-clock customer support and emergency assistance
                  throughout the journey.
                </p>
                <Badge variant="secondary">Always available</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Special Needs Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Specialized care for senior pets, medical conditions, or
                  anxiety with certified veterinary support.
                </p>
                <Badge variant="outline">+$50-150</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Carrier Rental</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Professional-grade travel carriers available for rent if you
                  don't have airline-approved equipment.
                </p>
                <Badge variant="outline">+$25-75</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Rush Service</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Expedited transport with 48-72 hour notice for urgent
                  relocations or emergencies.
                </p>
                <Badge variant="outline">+25% fee</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Nationwide Service Areas
              </h2>
              <p className="text-xl text-muted-foreground">
                We proudly serve all 50 states with comprehensive pet transport
                services
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Coverage & Availability
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold">All 50 States</p>
                      <p className="text-sm text-muted-foreground">
                        Complete coverage across the United States
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold">Major Cities</p>
                      <p className="text-sm text-muted-foreground">
                        Direct routes to all major metropolitan areas
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold">Rural Areas</p>
                      <p className="text-sm text-muted-foreground">
                        We reach remote locations other services won't
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold">International Connections</p>
                      <p className="text-sm text-muted-foreground">
                        Airport connections for international travel
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Popular Routes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">California ↔ New York</span>
                      <Badge variant="secondary">2-3 days</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Texas ↔ Florida</span>
                      <Badge variant="secondary">1-2 days</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Chicago ↔ Los Angeles</span>
                      <Badge variant="secondary">2-3 days</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Seattle ↔ Miami</span>
                      <Badge variant="secondary">3-4 days</Badge>
                    </div>
                    <div className="pt-3 border-t">
                      <p className="text-xs text-muted-foreground">
                        Custom routes available for any destination
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Information */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              No hidden fees, no surprises. Get an accurate quote based on your
              specific needs.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card>
                <CardHeader className="text-center">
                  <DollarSign className="w-8 h-8 text-primary mx-auto mb-2" />
                  <CardTitle>What Affects Price</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-left">
                    <li>• Distance traveled</li>
                    <li>• Pet size and weight</li>
                    <li>• Transport method</li>
                    <li>• Time of year</li>
                    <li>• Additional services</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
                  <CardTitle>What's Included</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-left">
                    <li>• Professional pet care</li>
                    <li>• GPS tracking</li>
                    <li>• Regular updates</li>
                    <li>• Insurance coverage</li>
                    <li>• 24/7 support</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                  <CardTitle>Price Protection</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-2 text-left">
                    <li>• No hidden fees</li>
                    <li>• Locked-in quotes</li>
                    <li>• Refund guarantee</li>
                    <li>• Price match policy</li>
                    <li>• Payment protection</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="text-lg px-8 py-3" asChild>
              <Link to="/contact">Get Your Free Quote Now</Link>
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Most quotes delivered within 2 hours • No obligation • Free
              consultation
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Book Your Pet's Transport?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied pet families who trust Dogument Pet
              Shipping for safe, reliable transport.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                variant="secondary"
                size="lg"
                className="text-lg px-8 py-3"
                asChild
              >
                <Link to="/contact">Get Free Quote</Link>
              </Button>
              <div className="flex items-center justify-center gap-2 text-primary-foreground">
                <Phone className="w-5 h-5" />
                <span className="text-lg">(415) 535-3078</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>No obligation quotes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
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
