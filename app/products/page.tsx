import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Our Products | Aluminium, Tools, Locks & Hardware | Farhan Hardware",
  description:
    "Browse our complete range of premium products: aluminium materials, professional tools, PVC doors, high-security locks, and hardware fittings. Quality products at competitive prices.",
  keywords:
    "aluminium materials, professional tools, PVC doors, door locks, hinges, hardware fittings, glass hardware, construction materials, building supplies",
  openGraph: {
    title: "Our Products | Farhan Aluminium Glass Hardware",
    description: "Premium quality aluminium, tools, PVC doors, locks and hardware supplies in Trivandrum",
    url: "https://farhan-hardware.com/products",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Products - Farhan Hardware",
    description: "Quality hardware and building materials",
  },
}

export default function Products() {
  const productSections = [
    {
      title: "Aluminium Materials",
      description:
        "High-quality aluminium sheets, profiles, and components for construction and industrial applications.",
      image: "/aluminium-materials.jpg",
    },
    {
      title: "Tools & Equipment",
      description: "Complete range of professional and DIY tools for construction, maintenance, and repair work.",
      image: "/hardware-tools-equipment.jpg",
    },
    {
      title: "PVC Doors",
      description: "Modern and durable PVC doors and frames with various designs and finishes.",
      image: "/pvc-doors.jpg",
    },
    {
      title: "Locks & Fittings",
      description: "Secure locks, hinges, handles, and all hardware fittings for doors and windows.",
      image: "/locks-hardware-fittings.jpg",
    },
  ]

  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-16">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="heading-display mb-4 text-white drop-shadow">Our Products</h1>
            <p className="text-lg text-white drop-shadow">Complete range of quality hardware and building materials</p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {productSections.map((section, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="relative h-64 w-full">
                    <Image
                      src={section.image || "/placeholder.svg"}
                      alt={section.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-primary mb-3">{section.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{section.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="bg-muted rounded-lg p-8 text-center">
              <h2 className="heading-md mb-4">Full Inventory Available</h2>
              <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                Our store carries a comprehensive inventory of quality hardware products. Visit us in-store to see the
                complete range of our offerings and get expert advice from our knowledgeable staff.
              </p>
              <a
                href="tel:+919562933340"
                className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
              >
                Call for Availability
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
