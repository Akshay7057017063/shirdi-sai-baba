type ServiceCardProps = {
  image: string;
  title: string;
  description: string;
};

export default function ServiceCard({
  image,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div
        className="h-56 bg-cover bg-center transition duration-500 group-hover:scale-105"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div className="p-6">
        <h3 className="text-xl font-extrabold text-[#1f2937]">{title}</h3>

        <p className="mt-3 text-sm leading-7 text-gray-600">{description}</p>

        <a
          href="/contact"
          className="mt-5 inline-block rounded-full bg-orange-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-700"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}