export default function AboutSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p className="font-semibold text-orange-700">About Our Agency</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Making Your Shirdi Journey Simple and Comfortable
          </h2>

          <p className="mt-6 leading-8 text-gray-700">
            Shirdi Sai Baba Travels helps devotees and tourists plan a smooth
            and comfortable journey to Shirdi. From cab booking and hotel stays
            to complete family and group tour packages, we manage everything
            with care and responsibility.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-8 shadow-md">
          <h3 className="text-2xl font-bold text-orange-700">
            Why Choose Us?
          </h3>

          <ul className="mt-6 space-y-4 text-gray-700">
            <li>🚕 Comfortable cab booking</li>
            <li>🏨 Budget and premium hotel options</li>
            <li>🙏 Shirdi darshan travel assistance</li>
            <li>👨‍👩‍👧‍👦 Family and group tour packages</li>
            <li>💬 Quick support on call and WhatsApp</li>
          </ul>
        </div>
      </div>
    </section>
  );
}