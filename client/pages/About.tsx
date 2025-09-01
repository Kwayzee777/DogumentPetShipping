import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  Shield,
  Award,
  Users,
  Heart,
  CheckCircle,
  Star,
  Truck,
  Globe,
  Clock,
  FileCheck,
  MapPin,
  Phone,
} from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Established 2009 • 15+ Years of Excellence
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About Dogument Pet Shipping
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              For over 15 years, we've been the trusted choice for pet families
              across America, safely transporting over 10,000 beloved pets with
              unmatched care and dedication.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Dogument Pet Shipping was founded in 2009 by Sarah and Mike
                    Chen, two passionate pet owners who experienced firsthand
                    the stress and uncertainty of relocating with their beloved
                    Golden Retriever, Max.
                  </p>
                  <p>
                    After struggling to find reliable, caring pet transport
                    services during their own cross-country move, they
                    recognized a critical gap in the industry. They envisioned a
                    company that would treat every pet like family and provide
                    the peace of mind that pet parents deserve.
                  </p>
                  <p>
                    What started as a small, local operation has grown into a
                    nationwide network of certified pet transport professionals,
                    serving families across all 50 states while maintaining our
                    core values of safety, compassion, and transparency.
                  </p>
                </div>
              </div>
              <div className="bg-muted rounded-lg p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      10,000+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Pets Transported
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      15+
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Years Experience
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      99.9%
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Safe Arrivals
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      50
                    </div>
                    <div className="text-sm text-muted-foreground">
                      States Served
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Our Mission & Values
            </h2>
            <p className="text-xl text-muted-foreground">
              Every decision we make is guided by our commitment to pet safety
              and family peace of mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Compassionate Care</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  We treat every pet as if they were our own, providing comfort,
                  attention, and love throughout their journey.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Safety First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Rigorous safety protocols, regular vehicle maintenance, and
                  continuous staff training ensure your pet's wellbeing.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Real-time tracking, regular updates, and clear communication
                  keep you informed every step of the way.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Meet Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground">
              Experienced professionals dedicated to setting the highest
              standards in pet transport.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-primary" />
                </div>
                <CardTitle>Sarah Chen</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Co-Founder & CEO
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  15+ years in pet transport. Certified Animal Care Professional
                  with expertise in pet behavior and safety protocols.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Truck className="w-12 h-12 text-primary" />
                </div>
                <CardTitle>Mike Chen</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Co-Founder & COO
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Former logistics manager with 20+ years experience. Oversees
                  fleet operations and safety compliance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="w-12 h-12 text-primary" />
                </div>
                <CardTitle>Dr. Lisa Rodriguez</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Chief Veterinary Advisor
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground text-center">
                  Licensed veterinarian with 12+ years experience. Develops
                  health and safety protocols for all transports.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Certifications & Compliance
            </h2>
            <p className="text-xl text-muted-foreground">
              We maintain the highest industry standards and certifications to
              ensure your pet's safety.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">USDA Licensed</h3>
              <p className="text-sm text-muted-foreground">
                Certified animal transportation company with USDA oversight
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">IPATA Member</h3>
              <p className="text-sm text-muted-foreground">
                International Pet and Animal Transportation Association member
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">DOT Certified</h3>
              <p className="text-sm text-muted-foreground">
                Department of Transportation certified commercial carrier
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Fully Insured</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive liability and cargo insurance coverage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Why Families Choose Dogument Pet Shipping
              </h2>
              <p className="text-xl text-muted-foreground">
                Experience the difference that dedication and expertise make.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      24/7 Support & Tracking
                    </h3>
                    <p className="text-muted-foreground">
                      Round-the-clock customer support and real-time GPS
                      tracking so you always know where your pet is and how
                      they're doing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Certified Pet Care Specialists
                    </h3>
                    <p className="text-muted-foreground">
                      All our drivers and handlers are trained in animal care,
                      pet behavior, and emergency procedures to ensure your
                      pet's comfort and safety.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Climate-Controlled Vehicles
                    </h3>
                    <p className="text-muted-foreground">
                      Our modern fleet features climate control, comfortable
                      carriers, and regular maintenance to provide the safest
                      possible environment.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Customer Testimonials
                </h3>
                <div className="space-y-6">
                  <div className="bg-white rounded-lg p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-3">
                      "Dogument made our cross-country move with our two Labs
                      stress-free. The updates and photos during transport gave
                      us such peace of mind."
                    </p>
                    <p className="text-sm font-semibold">
                      - Jennifer M., California
                    </p>
                  </div>

                  <div className="bg-white rounded-lg p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-3">
                      "Professional, caring, and reliable. They treated our
                      senior cat Max like family. Highly recommend!"
                    </p>
                    <p className="text-sm font-semibold">- Robert K., Texas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Trust Us with Your Pet?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of satisfied pet families who've chosen Dogument
              Pet Shipping for safe, reliable transport.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
