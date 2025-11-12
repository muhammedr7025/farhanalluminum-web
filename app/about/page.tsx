import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "About Farhan Aluminium Glass Hardware | Trusted Hardware Supplier",
  description:
    "Learn about Farhan Aluminium Glass Hardware. We're the trusted local hardware supplier in Chanthavila, Trivandrum, Kerala, offering premium quality products and expert service for over years.",
  keywords:
    "hardware supplier trivandrum, local hardware store, aluminium supplier, glass hardware supplier, PVC doors supplier, building materials supplier",
  openGraph: {
    title: "About Farhan Aluminium Glass Hardware",
    description:
      "Trusted hardware supplier in Chanthavila with quality products and professional service since establishment",
    url: "https://farhan-hardware.com/about",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Farhan Hardware",
    description: "Your trusted hardware supplier in Trivandrum",
  },
}

export default function About() {
  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-16">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="heading-display mb-4 text-white drop-shadow">About Farhan Aluminium Glass Hardware</h1>
            <p className="text-lg text-white drop-shadow">
              Your trusted partner for premium hardware and building materials
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* About Section */}
            <div className="mb-16">
              <h2 className="heading-md mb-6 drop-shadow">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Founded as a beacon of quality and reliability, Farhan Aluminium Glass Hardware has been serving the
                Chanthavila community with premium hardware, aluminium materials, and building supplies for years. Our
                convenient location near Sainik School makes us the go-to destination for contractors, builders, and DIY
                enthusiasts alike.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We pride ourselves on maintaining the highest standards of quality while offering competitive pricing.
                Our extensive inventory includes aluminium profiles, glass hardware, PVC doors, professional tools, and
                a wide range of fittings and locks.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div>
                <h3 className="heading-md text-primary mb-4">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To provide exceptional quality hardware and building materials at fair prices, backed by expert advice
                  and reliable service. We are committed to being the trusted partner for all your hardware needs in the
                  region.
                </p>
              </div>
              <div>
                <h3 className="heading-md text-primary mb-4">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the most trusted and preferred hardware supplier in Trivandrum, known for our quality products,
                  competitive pricing, and outstanding customer service.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div>
              <h3 className="heading-md mb-8">Why Choose Us?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="text-primary text-2xl font-bold flex-shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Wide Selection</h4>
                    <p className="text-gray-600">From aluminium profiles to complete hardware solutions</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary text-2xl font-bold flex-shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Trusted Brands</h4>
                    <p className="text-gray-600">We stock only reputable brands you can trust</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary text-2xl font-bold flex-shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Competitive Pricing</h4>
                    <p className="text-gray-600">Best prices without compromising on quality</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-primary text-2xl font-bold flex-shrink-0">✓</div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Expert Service</h4>
                    <p className="text-gray-600">Knowledgeable staff to guide your purchases</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
