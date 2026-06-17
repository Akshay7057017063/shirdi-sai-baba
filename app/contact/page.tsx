export default function ContactPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-orange-700">Contact Us</p>

        <h1 className="mt-3 text-4xl font-bold text-[#3b2414]">
          Book Your Shirdi Trip
        </h1>

        <p className="mt-4 text-gray-700">
          Contact us for Shirdi tour packages, cab booking, hotel booking, and
          group travel enquiries.
        </p>

        <div className="mt-8 rounded-3xl bg-white p-8 shadow-md">
          <p className="text-gray-700">Address: Shirdi, Maharashtra, India</p>
          <p className="mt-3 text-gray-700">Phone: +91 XXXXX XXXXX</p>
          <p className="mt-3 text-gray-700">WhatsApp: +91 XXXXX XXXXX</p>
          <p className="mt-3 text-gray-700">Email: info@example.com</p>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            className="mt-6 inline-block rounded-full bg-green-600 px-7 py-3 font-semibold text-white hover:bg-green-700"
          >
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </main>
  );
}