import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import PackageCard from "@/components/PackageCard";
import GalleryCard from "@/components/GalleryCard";
import StatsSection from "@/components/StatsSection";
import BookingSection from "@/components/BookingSection";
import CarSlider from "@/components/CarSlider";

const services = [
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Shirdi Sai Baba Darshan",
    description:
      "Complete travel assistance for Sai Baba temple darshan with cab, hotel and family package support.",
  },
  {
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    title: "Samadhi Mandir Visit",
    description:
      "Peaceful darshan planning with local travel guidance and comfortable cab service in Shirdi.",
  },
  {
    image: "/posters/Khandoba-Mandir.jpg",
    title: "Local Shirdi Sightseeing",
    description:
      "Visit Khandoba Mandir, Lendi Baug, Dwarkamai, Chavadi and other important places in Shirdi.",
  },
];

const packages = [
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "One Day Shirdi Tour",
    location: "Shirdi",
    price: "Starting ₹2,999",
    description:
      "Best package for quick Sai Baba darshan with cab support and same-day return option.",
  },
  {
    image: "/posters/Khandoba-Mandir.jpg",
    title: "Shirdi Local Sightseeing",
    location: "Shirdi Local",
    price: "Starting ₹1,999",
    description:
      "Explore famous places near Shirdi including Khandoba Mandir, Lendi Baug and Dwarkamai.",
  },
  {
    image: "/posters/Wet-N-Joy-Water-Park.jpg",
    title: "Family Fun Package",
    location: "Shirdi + Water Park",
    price: "Custom Price",
    description:
      "Add Wet N Joy Water Park to your Shirdi tour package for family and kids entertainment.",
  },
  {
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    title: "Shirdi Darshan Package",
    location: "Temple Visit",
    price: "Starting ₹3,999",
    description:
      "Comfortable darshan package with cab, hotel booking and complete travel assistance.",
  },
  {
    image: "/posters/Lendi-Baug.jpg",
    title: "Lendi Baug Visit",
    location: "Shirdi",
    price: "Best Price",
    description:
      "Plan a peaceful visit to Lendi Baug with local cab and sightseeing support.",
  },
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Group Tour Package",
    location: "Shirdi Yatra",
    price: "Custom Price",
    description:
      "Special package for families, bhajan mandals, offices and large devotional groups.",
  },
];

const gallery = [
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Shirdi Sai Baba Temple",
  },
  {
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    title: "Samadhi Mandir",
  },
  {
    image: "/posters/Khandoba-Mandir.jpg",
    title: "Khandoba Mandir",
  },
  {
    image: "/posters/Lendi-Baug.jpg",
    title: "Lendi Baug",
  },
  {
    image: "/posters/Wet-N-Joy-Water-Park.jpg",
    title: "Wet N Joy Water Park",
  },
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Shirdi Darshan",
  },
];

export default function Home() {
  return (
    <main>
      <HeroSection />

      {/* Services */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold text-orange-600">Our Services</p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Complete Shirdi Travel Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
            We provide Shirdi tour packages, cab booking, hotel booking,
            airport pickup, family trips and local sightseeing.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((item) => (
              <ServiceCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Car Slider / Fleets */}
      <CarSlider />

      {/* Packages */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold text-orange-600">Popular Packages</p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Shirdi Tour Packages
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
            Select the best travel package for Sai Baba darshan, local
            sightseeing, family trips and group tours.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <PackageCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Gallery */}
      <section className="bg-orange-50 px-6 py-20">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-bold text-orange-600">Our Gallery</p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Shirdi Travel Gallery
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <GalleryCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-bold text-orange-600">Why Choose Us</p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
              Your Trusted Travel Partner in Shirdi
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              We make your Shirdi journey smooth, safe and comfortable with
              reliable cab service, hotel support, package planning and quick
              customer assistance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl bg-orange-50 p-6">
              <h3 className="text-xl font-extrabold text-gray-900">
                24/7 Support
              </h3>
              <p className="mt-3 text-gray-600">
                Quick assistance for cab booking and travel enquiries.
              </p>
            </div>

            <div className="rounded-3xl bg-orange-50 p-6">
              <h3 className="text-xl font-extrabold text-gray-900">
                Clean Cabs
              </h3>
              <p className="mt-3 text-gray-600">
                Comfortable cars for family and group travel.
              </p>
            </div>

            <div className="rounded-3xl bg-orange-50 p-6">
              <h3 className="text-xl font-extrabold text-gray-900">
                Best Packages
              </h3>
              <p className="mt-3 text-gray-600">
                Affordable Shirdi tour and sightseeing packages.
              </p>
            </div>

            <div className="rounded-3xl bg-orange-50 p-6">
              <h3 className="text-xl font-extrabold text-gray-900">
                Easy Booking
              </h3>
              <p className="mt-3 text-gray-600">
                Simple call, WhatsApp and online enquiry process.
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingSection />
    </main>
  );
}