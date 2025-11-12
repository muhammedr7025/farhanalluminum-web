"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-black bg-opacity-40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Farhan Aluminium Glass Hardware Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span
              className={`text-xl font-bold hidden sm:inline transition-colors duration-300 ${
                isScrolled ? "text-primary" : "text-white"
              }`}
            >
              Farhan
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-gray-200"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-gray-200"
              }`}
            >
              About
            </Link>
            <Link
              href="/products"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-gray-200"
              }`}
            >
              Products
            </Link>
            <Link
              href="/gallery"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-gray-200"
              }`}
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className={`font-medium transition-colors duration-300 ${
                isScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-gray-200"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Call Now Button */}
          <a
            href="tel:+919562933340"
            className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:opacity-90 transition-opacity text-sm sm:text-base"
          >
            Call Now
          </a>
        </div>
      </div>
    </nav>
  )
}
