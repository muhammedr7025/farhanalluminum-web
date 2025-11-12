import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Gallery | Shop & Products | Farhan Aluminium Glass Hardware",
  description:
    "Explore our gallery showcasing our shop, premium product collections, and hardware supplies. See our wide range of aluminium materials, tools, locks, and building materials.",
  keywords:
    "hardware gallery, shop gallery, product gallery, aluminium products, glass hardware products, PVC doors, construction materials gallery",
  openGraph: {
    title: "Gallery | Farhan Aluminium Glass Hardware",
    description: "View our shop, product collections, and premium hardware supplies",
    url: "https://farhan-hardware.com/gallery",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gallery - Farhan Hardware",
    description: "Explore our shop and product collections",
  },
}

const galleryImages = [
  {
    id: 1,
    category: "Shop",
    title: "Main Shop Display",
    image: "/hardware-shop-storefront-with-tools-and-materials.jpg",
  },
  {
    id: 2,
    category: "Shop",
    title: "Tools Section",
    image: "/professional-tools-and-equipment-display.jpg",
  },
  {
    id: 3,
    category: "Shop",
    title: "Hardware Shelves",
    image: "/organized-hardware-fittings-and-locks-display.jpg",
  },
  {
    id: 4,
    category: "Shop",
    title: "Aluminium Section",
    image: "/aluminium-profiles-and-materials-storage.jpg",
  },
  {
    id: 5,
    category: "Collection",
    title: "Premium Locks",
    image: "/high-security-locks-and-door-hardware.jpg",
  },
  {
    id: 6,
    category: "Collection",
    title: "Glass Hardware",
    image: "/glass-door-handles-and-fixtures.jpg",
  },
  {
    id: 7,
    category: "Collection",
    title: "PVC Doors",
    image: "/modern-pvc-doors-and-frames.jpg",
  },
  {
    id: 8,
    category: "Collection",
    title: "Building Materials",
    image: "/construction-materials-and-supplies.jpg",
  },
]

const clients = [
  "Builders & Contractors",
  "Home Renovation Teams",
  "Interior Designers",
  "DIY Enthusiasts",
  "Facility Managers",
  "Industrial Partners",
  "Architects",
  "Construction Companies",
]

export default function Gallery() {
  const shopImages = galleryImages.filter((img) => img.category === "Shop")
  const collectionImages = galleryImages.filter((img) => img.category === "Collection")

  return (
    <main>
      <Navbar />

      <div className="pt-24 pb-16">
        {/* Header Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="heading-display mb-4 text-white drop-shadow">Our Gallery</h1>
            <p className="text-lg text-white drop-shadow">Explore our shop, collections, and premium products</p>
          </div>
        </section>

        {/* Shop Images Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="heading-md mb-12 text-center drop-shadow">Our Shop</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shopImages.map((image) => (
                <div key={image.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative h-64 w-full">
                    <Image
                      src={image.image || "/placeholder.svg"}
                      alt={image.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <p className="text-sm text-primary font-semibold mb-2">SHOP</p>
                    <h3 className="font-bold text-gray-800">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Our Collection Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="heading-md mb-4 drop-shadow">Explore Our Collection</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Premium quality products carefully selected to meet all your hardware and building material needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {collectionImages.map((image) => (
                <div key={image.id} className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative h-64 w-full">
                    <Image
                      src={image.image || "/placeholder.svg"}
                      alt={image.title}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <p className="text-sm text-primary font-semibold mb-2">COLLECTION</p>
                    <h3 className="font-bold text-gray-800">{image.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clients Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="heading-md mb-4 drop-shadow">Our Clients</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Trusted by diverse clients across multiple industries for quality hardware and professional service
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {clients.map((client, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-primary to-primary/80 text-white p-8 rounded-lg text-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <p className="font-bold text-lg">{client}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="heading-md mb-6 text-white drop-shadow">Ready to Explore?</h2>
            <p className="text-lg mb-8 drop-shadow">
              Visit our shop today to see our complete range of premium hardware and building materials.
            </p>
            <a
              href="tel:+919562933340"
              className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
