import { DesktopNav } from "@/components/navigation"
import Navigation from '@/components/Hero/navigation'
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import Custombtn from "@/components/CustomButton/Custombtn"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <DesktopNav />
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 pt-38 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-blue-800 dark:to-blue-950">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact <span className="text-amber-600 font-display">Us</span>
          </h1>
          <p className="text-lg text-color max-w-2xl mx-auto">
            Ready to experience exceptional dining? Get in touch to make a reservation or learn more about our
            restaurant.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-6 w-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Location</h3>
                        <p className="text-color">
                          123 Restaurant Street
                          <br />
                          Downtown District
                          <br />
                          City, State 12345
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Phone className="h-6 w-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                        <p className="text-color">(555) 123-4567</p>
                        <p className="text-sm text-stone-500 mt-1">Call for reservations and inquiries</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Mail className="h-6 w-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                        <p className="text-color">info@h100restaurant.com</p>
                        <p className="text-sm text-stone-500 mt-1">We'll respond within 24 hours</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Clock className="h-6 w-6 text-amber-600 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                        <div className="text-color space-y-1">
                          <p>Monday - Thursday: 5:00 PM - 10:00 PM</p>
                          <p>Friday - Saturday: 5:00 PM - 11:00 PM</p>
                          <p>Sunday: 4:00 PM - 9:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Make a Reservation</CardTitle>
                  <p className="text-color">
                    Fill out the form below and we'll get back to you shortly to confirm your reservation.
                  </p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input className="mt-3 py-6" id="firstName" placeholder="John" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input className="mt-3 py-6" id="lastName" placeholder="Doe" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input className="mt-3 py-6" id="email" type="email" placeholder="john@example.com" />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input className="mt-3 py-6" id="phone" type="tel" placeholder="(555) 123-4567" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Preferred Date</Label>
                        <Input className="mt-3 py-6" id="date" type="date" />
                      </div>
                      <div>
                        <Label htmlFor="time">Preferred Time</Label>
                        <Input className="mt-3 py-6" id="time" type="time" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="guests">Number of Guests</Label>
                      <Input className="mt-3 py-6" id="guests" type="number" min="1" max="20" placeholder="2" />
                    </div>

                    <div>
                      <Label htmlFor="message">Special Requests</Label>
                      <Textarea
                        id="message"
                        placeholder="Any dietary restrictions, special occasions, or other requests..."
                        rows={4}
                        className="mt-3 py-6"
                      />
                    </div>

                    <Button type="submit" className="w-full py-6 cursor-pointer bg-amber-600 hover:bg-amber-700">
                      Submit Reservation Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
