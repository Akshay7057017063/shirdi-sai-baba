export default function CabBookingPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-orange-700">Cab Booking</p>

        <h1 className="mt-3 text-4xl font-bold text-[#3b2414]">
          Shirdi Cab Booking Service
        </h1>

        <p className="mt-6 leading-8 text-gray-700">
          Book comfortable and clean cabs for Shirdi, Pune, Mumbai, Nashik,
          Aurangabad, and nearby destinations. We provide one-way, round-trip,
          family, and group travel options.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-orange-700">
              Available Cab Options
            </h3>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li>🚗 Sedan Car</li>
              <li>🚙 SUV Car</li>
              <li>🚐 Tempo Traveller</li>
              <li>🚌 Mini Bus for groups</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-orange-50 p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-orange-700">
              Popular Routes
            </h3>

            <ul className="mt-6 space-y-4 text-gray-700">
              <li>Pune to Shirdi</li>
              <li>Mumbai to Shirdi</li>
              <li>Nashik to Shirdi</li>
              <li>Aurangabad to Shirdi</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}