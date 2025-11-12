import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ContactForm from "@/components/contact-form"
import Map from "@/components/map"

export const metadata: Metadata = {
  title: "Contact Farhan Aluminium Glass Hardware | Trivandrum Hardware Store",
  description:
    "Contact Farhan Aluminium Glass Hardware in Chanthavila, Trivandrum. Phone: 9562933340. Visit our shop at S Square, Chanaikonam for all your hardware needs.",
  keywords:
    "hardware store contact, hardware shop trivandrum, contact farhan hardware, hardware store chanthavila, hardware supplies near me",
  openGraph: {
    title: "Contact Us | Farhan Aluminium Glass Hardware",
    description: "Get in touch with Farhan Hardware - visit us in Chanthavila, Trivandrum",
    url: "https://farhan-hardware.com/contact",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact - Farhan Hardware",
    description: "Visit our hardware store in Trivandrum",
  },
}

export default function Contact() {
  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-16">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="heading-display mb-4 text-white drop-shadow">Get In Touch</h1>
            <p className="text-lg text-white drop-shadow">
              Have questions? We'd love to hear from you. Contact us today!
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* Contact Details */}
              <div>
                <h2 className="heading-md text-primary mb-8">Contact Details</h2>

                <div className="space-y-8">
                  {/* Address */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Address</h3>
                    <p className="text-gray-700">
                      S square, PO, nr. Sainik School
                      <br />
                      Chanaikonam, Chanthavila
                      <br />
                      Kerala 695585, India
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Phone</h3>
                    <div className="space-y-2">
                      <a href="tel:+919562933340" className="text-primary font-semibold hover:underline block">
                        +91 9562933340
                      </a>
                      <a href="tel:+919562933341" className="text-primary font-semibold hover:underline block">
                        +91 9562933341
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Email</h3>
                    <a href="mailto:farhanssquare@gmail.com" className="text-primary font-semibold hover:underline">
                      farhanssquare@gmail.com
                    </a>
                  </div>

                  {/* Business Hours */}
                  <div>
                    <h3 className="font-bold text-lg mb-2">Business Hours</h3>
                    <div className="space-y-1 text-gray-700">
                      <p>Monday - Saturday: 9:00 AM - 6:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="heading-md text-primary mb-8">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>

            {/* Map Section */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <h2 className="heading-md text-primary mb-8">Visit Us</h2>
              <Map />
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
