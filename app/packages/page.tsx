import PackageCard from "@/components/PackageCard";

const packages = [
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "One Day Shirdi Trip",
    location: "Shirdi",
    price: "Starting ₹2,999",
    description:
      "Ideal for quick Sai Baba darshan with cab support and same-day return option.",
  },
  {
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    title: "Two Days Shirdi Tour",
    location: "Shirdi Darshan",
    price: "Starting ₹5,999",
    description:
      "Includes travel assistance, hotel stay options, local sightseeing and relaxed darshan planning.",
  },
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Family Shirdi Package",
    location: "Family Tour",
    price: "Starting ₹6,999",
    description:
      "Comfortable family tour with cab, hotel support and full travel assistance for Sai Baba darshan.",
  },
  {
    image: "/posters/Khandoba-Mandir.jpg",
    title: "Shirdi Local Sightseeing",
    location: "Shirdi Local",
    price: "Starting ₹1,999",
    description:
      "Explore Khandoba Mandir, Lendi Baug, Dwarkamai, Chavadi and important local places in Shirdi.",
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
    image: "/posters/Wet-N-Joy-Water-Park.jpg",
    title: "Wet N Joy Water Park Package",
    location: "Shirdi + Water Park",
    price: "Custom Price",
    description:
      "Add Wet N Joy Water Park to your family package with cab, hotel and travel support.",
  },
  {
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    title: "Mumbai to Shirdi Package",
    location: "Mumbai to Shirdi",
    price: "Custom Price",
    description:
      "Cab and tour package from Mumbai to Shirdi with flexible pickup and comfortable travel.",
  },
  {
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    title: "Pune to Shirdi Package",
    location: "Pune to Shirdi",
    price: "Custom Price",
    description:
      "Comfortable cab service and tour package from Pune to Shirdi for families and groups.",
  },
  {
    image: "/posters/Khandoba-Mandir.jpg",
    title: "Group Tour Package",
    location: "Shirdi Yatra",
    price: "Custom Price",
    description:
      "Best for bhajan mandals, families, offices and large devotional groups.",
  },
];

export default function PackagesPage() {
  return (
    <main className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl text-center">
        <p className="font-bold text-orange-600">Packages</p>

        <h1 className="mt-3 text-4xl font-extrabold text-gray-900 md:text-5xl">
          Shirdi Tour Packages
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
          Select the best travel package for Shirdi Sai Baba darshan, family
          trip, local sightseeing or group tour.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => (
            <PackageCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </main>
  );
}