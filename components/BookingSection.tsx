export default function BookingSection() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-bold text-orange-600">Book Your Journey</p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Book Your Shirdi Trip With Ease
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-600">
            Contact us for Shirdi tour packages, cab booking, hotel booking,
            Nashik darshan, Shani Shingnapur trip, airport pickup and local
            sightseeing.
          </p>

          <div className="mt-8 space-y-4">
            <p className="font-semibold text-gray-700">📞 Phone: +91 XXXXX XXXXX</p>
            <p className="font-semibold text-gray-700">💬 WhatsApp: +91 XXXXX XXXXX</p>
            <p className="font-semibold text-gray-700">📍 Location: Shirdi, Maharashtra</p>
          </div>
        </div>

        <form className="rounded-3xl bg-orange-50 p-8 shadow-md">
          <div className="grid gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="rounded-2xl border border-orange-100 bg-white px-5 py-4 outline-none focus:border-orange-500"
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              className="rounded-2xl border border-orange-100 bg-white px-5 py-4 outline-none focus:border-orange-500"
            />

            <select className="rounded-2xl border border-orange-100 bg-white px-5 py-4 outline-none focus:border-orange-500">
              <option>Select Service</option>
              <option>Shirdi Tour Package</option>
              <option>Cab Booking</option>
              <option>Hotel Booking</option>
              <option>Nashik Darshan</option>
              <option>Airport Pickup</option>
            </select>

            <textarea
              placeholder="Your Message"
              rows={4}
              className="rounded-2xl border border-orange-100 bg-white px-5 py-4 outline-none focus:border-orange-500"
            />

            <button
              type="button"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
            >
              Send Enquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}