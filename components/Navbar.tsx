import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-2xl font-bold text-orange-700">
          Shirdi Sai Baba Travels
        </Link>

        <div className="hidden gap-8 font-medium text-gray-700 md:flex">
          <Link href="/" className="hover:text-orange-700">
            Home
          </Link>
          <Link href="/about" className="hover:text-orange-700">
            About
          </Link>
          <Link href="/packages" className="hover:text-orange-700">
            Packages
          </Link>
          <Link href="/cab-booking" className="hover:text-orange-700">
            Cab Booking
          </Link>
          <Link href="/hotels" className="hover:text-orange-700">
            Hotels
          </Link>
          <Link href="/gallery" className="hover:text-orange-700">
            Gallery
          </Link>
          <Link href="/contact" className="hover:text-orange-700">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}