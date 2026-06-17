export default function StatsSection() {
  const stats = [
    {
      number: "1200+",
      label: "Happy Customers",
    },
    {
      number: "25+",
      label: "Tour Packages",
    },
    {
      number: "24/7",
      label: "Cab Support",
    },
    {
      number: "100%",
      label: "Travel Assistance",
    },
  ];

  return (
    <section className="bg-orange-600 px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="rounded-3xl bg-white/10 p-8 text-white backdrop-blur-md">
            <h3 className="text-4xl font-extrabold">{item.number}</h3>
            <p className="mt-3 font-medium text-orange-50">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}