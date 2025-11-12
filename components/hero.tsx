import Image from "next/image"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden pt-16">
      {/* Background Image */}
      <Image
        src="/hardware-shop-with-tools-and-materials.jpg"
        alt="Farhan Aluminium Glass Hardware shop front"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="text-center text-white max-w-2xl">
          <h1 className="heading-display mb-4">Your One-Stop Shop for Premium Hardware</h1>
          <p className="text-lg md:text-xl mb-8 text-gray-100">
            Aluminium, Glass, Tools, PVC Doors, and Locks in Chanthavila, Trivandrum
          </p>
          <Link
            href="/products"
            className="inline-block px-8 py-3 bg-primary hover:opacity-90 text-white font-bold rounded-lg transition-opacity text-lg"
          >
            View Our Products
          </Link>
        </div>
      </div>
    </section>
  )
}
