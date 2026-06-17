type PackageCardProps = {
  image: string;
  title: string;
  location: string;
  price: string;
  description: string;
};

export default function PackageCard({
  image,
  title,
  location,
  price,
  description,
}: PackageCardProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img src={image} alt={title} className="h-56 w-full object-cover" />

      <div className="p-6">
        <p className="text-sm font-bold text-orange-600">{location}</p>

        <h3 className="mt-2 text-xl font-extrabold text-gray-900">{title}</h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">{description}</p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-lg font-extrabold text-orange-600">{price}</p>

          <a
            href="/contact"
            className="rounded-full bg-orange-600 px-5 py-2 text-sm font-bold text-white transition hover:bg-orange-700"
          >
            Enquire
          </a>
        </div>
      </div>
    </div>
  );
}