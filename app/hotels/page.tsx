export default function HotelsPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-orange-700">Hotel Booking</p>

        <h1 className="mt-3 text-4xl font-bold text-[#3b2414]">
          Hotels Near Shirdi Sai Baba Mandir
        </h1>

        <p className="mt-6 leading-8 text-gray-700">
          We help you find clean and comfortable hotel options near Shirdi Sai
          Baba Mandir based on your budget, family size, and travel dates.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-orange-700">
              Budget Hotels
            </h3>
            <p className="mt-3 text-gray-700">
              Affordable stay options for short trips.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-orange-700">
              Deluxe Hotels
            </h3>
            <p className="mt-3 text-gray-700">
              Comfortable rooms for families and groups.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="text-xl font-bold text-orange-700">
              Premium Hotels
            </h3>
            <p className="mt-3 text-gray-700">
              Premium stay experience near temple area.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}