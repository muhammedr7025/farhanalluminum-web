import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import ProductCard from "@/components/product-card"
import ClientsCarousel from "@/components/clients-carousel"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Farhan Aluminium Glass Hardware | Premium Hardware & Building Materials in Trivandrum",
  description:
    "Farhan Aluminium Glass Hardware - Your trusted source for premium aluminium, glass hardware, PVC doors, tools, and building materials in Chanthavila, Trivandrum, Kerala.",
  keywords:
    "hardware store trivandrum, aluminium materials, glass hardware, PVC doors, locks and fittings, building materials, construction tools",
  openGraph: {
    title: "Farhan Aluminium Glass Hardware | Premium Hardware Supplies",
    description: "Premium quality hardware, aluminium materials, glass hardware, and building supplies in Trivandrum",
    url: "https://farhan-hardware.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farhan Aluminium Glass Hardware",
    description: "Premium hardware and building materials supplier in Trivandrum",
  },
}

export default function Home() {
  const collectionImages = [
    { id: 1, title: "Premium Aluminium Profiles", image: "/aluminium-profiles-and-materials-storage.jpg" },
    { id: 2, title: "Professional Power Tools", image: "/professional-tools-and-equipment-display.jpg" },
    { id: 3, title: "High Security Locks", image: "/high-security-locks-and-door-hardware.jpg" },
    { id: 4, title: "Modern Door Handles", image: "/glass-door-handles-and-fixtures.jpg" },
    { id: 5, title: "Glass Hardware Fixtures", image: "/organized-hardware-fittings-and-locks-display.jpg" },
    { id: 6, title: "Premium PVC Doors", image: "/modern-pvc-doors-and-frames.jpg" },
  ]

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-lg text-center mb-12">Our Main Categories</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard
              title="Aluminium Materials"
              description="High-quality aluminium sheets, profiles, and components for all your needs"
              image="/aluminium-materials.jpg"
            />
            <ProductCard
              title="Tools & Equipment"
              description="Professional and DIY tools for construction and repairs"
              image="/hardware-tools-equipment.jpg"
            />
            <ProductCard
              title="PVC Doors"
              description="Durable PVC doors and frames with modern designs"
              image="/pvc-doors.jpg"
            />
            <ProductCard
              title="Locks & Fittings"
              description="Secure locks, hinges, and hardware fittings"
              image="/locks-hardware-fittings.jpg"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Trusted By Industry Leaders</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Serving diverse clients with premium quality and professional service
            </p>
          </div>
          <ClientsCarousel />
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-lg text-center mb-12">Quality Hardware, Expert Service</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Wide Selection", icon: "📦" },
              { title: "Trusted Brands", icon: "✓" },
              { title: "Competitive Pricing", icon: "💰" },
              { title: "Local & Reliable", icon: "📍" },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-secondary">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-4">Explore Our Collection</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Premium products handpicked to meet all your hardware and building material needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collectionImages.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6 relative z-10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <p className="text-sm font-semibold text-primary uppercase tracking-wider">Premium Collection</p>
                  </div>
                  <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-block px-8 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-lg mb-6">Ready to Find What You Need?</h2>
          <p className="text-lg mb-8">Visit us in-store to see our full inventory of premium hardware and materials.</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get Directions
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
