type FleetCardProps = {
  image: string;
  name: string;
  seats: string;
  price: string;
};

export default function FleetCard({ image, name, seats, price }: FleetCardProps) {
  return (
    <div className="rounded-3xl bg-white p-5 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img
        src={image}
        alt={name}
        className="mx-auto h-40 w-full object-contain"
      />

      <h3 className="mt-4 text-xl font-extrabold text-gray-900">{name}</h3>

      <p className="mt-2 text-sm text-gray-600">{seats}</p>

      <p className="mt-3 text-lg font-bold text-orange-600">{price}</p>

      <a
        href="/cab-booking"
        className="mt-5 inline-block rounded-full border border-orange-600 px-5 py-2 text-sm font-bold text-orange-600 transition hover:bg-orange-600 hover:text-white"
      >
        Book Cab
      </a>
    </div>
  );
}