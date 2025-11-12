import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Logo & Summary */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo.png"
                alt="Farhan Aluminium Glass Hardware Logo"
                width={40}
                height={40}
                className="object-contain filter brightness-200"
              />
              <h3 className="text-xl font-bold">Farhan</h3>
            </div>
            <p className="text-gray-300 text-sm">
              Your one-stop shop for premium aluminium, glass, tools, and hardware supplies in Chanthavila, Trivandrum.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-semibold">Address:</span>
                <br />S square, PO, nr. Sainik School
                <br />
                Chanaikonam, Chanthavila
                <br />
                Kerala 695585
              </p>
              <p>
                <a href="tel:+919562933340" className="text-gray-300 hover:text-white transition-colors">
                  <span className="font-semibold">Phone:</span> +91 9562933340
                </a>
              </p>
              <p>
                <a href="mailto:farhanssquare@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  <span className="font-semibold">Email:</span> farhanssquare@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Hours:</span>
                <br />
                Mon - Sat: 9:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} Farhan Aluminium Glass Hardware. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
