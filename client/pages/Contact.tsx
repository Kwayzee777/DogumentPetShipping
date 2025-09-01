import { Header } from "@/components/Header";
import { QuoteForm } from "@/components/QuoteForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  FileText,
  HelpCircle,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Users,
  Shield,
} from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              24/7 Support Available
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Contact Dogument Pet Shipping
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Ready to transport your pet safely? Get a free quote, ask
              questions, or speak with our certified pet transport specialists.
              We're here to help 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-3">
                <Phone className="w-5 h-5 mr-2" />
                Call (415) 535-3078
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                <Mail className="w-5 h-5 mr-2" />
                Email Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Get Your Free Quote
              </h2>
              <p className="text-muted-foreground mb-8">
                Fill out this form and we'll get back to you within 2 hours with
                a personalized quote for your pet's transport.
              </p>

              <QuoteForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  Multiple ways to reach our pet transport specialists. We're
                  here when you need us.
                </p>
              </div>

              {/* Primary Contact Methods */}
              <div className="grid gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">
                          Phone Support
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          Speak directly with our pet transport specialists
                        </p>
                        <div className="space-y-1">
                          <p className="text-lg font-semibold text-primary">
                            (415) 535-3078
                          </p>
                          <Badge variant="secondary">24/7 Emergency Line</Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">
                          Email Support
                        </h3>
                        <p className="text-muted-foreground mb-3">
                          Send us detailed questions or requests
                        </p>
                        <div className="space-y-1">
                          <p className="text-lg font-semibold text-primary">
                            info@dogument.com
                          </p>
                          <Badge variant="secondary">
                            Response within 2 hours
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Business Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Monday - Friday
                      </span>
                      <span className="font-semibold">
                        6:00 AM - 10:00 PM EST
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="font-semibold">
                        8:00 AM - 8:00 PM EST
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="font-semibold">
                        10:00 AM - 6:00 PM EST
                      </span>
                    </div>
                    <div className="pt-3 border-t">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                        <span className="text-sm font-semibold">
                          Emergency Support: 24/7
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Location */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Headquarters
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="font-semibold">Dogument Pet Shipping HQ</p>
                    <div className="text-muted-foreground">
                      <p>100 N Hill Dr STE 16</p>
                      <p>Brisbane, CA 94005</p>
                      <p>United States</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <MapPin className="w-4 h-4 mr-2" />
                      View on Map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-muted-foreground">
                Quick answers to common questions about our pet transport
                services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary mt-1" />
                    How much does pet transport cost?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Costs vary based on distance, pet size, and service type.
                    Ground transport typically ranges from $300-800, while air
                    transport ranges from $500-1500. Get a free personalized
                    quote above.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary mt-1" />
                    How far in advance should I book?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We recommend booking 2-4 weeks in advance for optimal
                    scheduling. However, we can often accommodate rush requests
                    with 48-72 hours notice for an additional fee.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary mt-1" />
                    What safety measures do you have?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    All vehicles are climate-controlled with GPS tracking. Our
                    drivers are certified in pet care, and we maintain
                    comprehensive insurance. Pets receive regular comfort stops
                    and health checks.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-primary mt-1" />
                    Can I track my pet during transport?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes! All transports include real-time GPS tracking and
                    regular photo/video updates. You'll receive a tracking link
                    and updates every 4-6 hours during the journey.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">
                Don't see your question answered here?
              </p>
              <Button variant="outline">View Complete FAQ</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 bg-red-50 border-t border-red-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Emergency Support
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              If your pet is currently in transport and you have an emergency,
              contact us immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Phone className="w-5 h-5 mr-2" />
                Emergency Line: (555) 911-PETS
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-red-200 text-red-700 hover:bg-red-50"
              >
                Track Your Pet
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              Available 24/7 • Average response time: Under 5 minutes
            </p>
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
