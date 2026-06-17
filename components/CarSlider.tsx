"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const cars = [
  {
    name: "Swift Dzire",
    image: "/cars/1.jpg",
    seats: "4 Seater AC Sedan",
    use: "Best for small family trips, Shirdi local sightseeing and airport pickup.",
  },
  {
    name: "Toyota Etios",
    image: "/cars/2-1.jpg",
    seats: "4 Seater AC Sedan",
    use: "Comfortable sedan cab for Shirdi darshan and nearby travel routes.",
  },
  {
    name: "Maruti Ertiga",
    image: "/cars/3-2.jpg",
    seats: "6-7 Seater AC SUV",
    use: "Perfect for family tours, Shirdi packages and Nashik darshan trips.",
  },
  {
    name: "Innova Crysta",
    image: "/cars/16.jpg",
    seats: "6-7 Seater Premium SUV",
    use: "Premium comfortable cab for long-distance travel and family journeys.",
  },
  {
    name: "Tempo Traveller",
    image: "/cars/17.jpg",
    seats: "12-17 Seater",
    use: "Best option for group tours, yatra, families and devotional trips.",
  },
  {
    name: "Luxury Cab",
    image: "/cars/18.jpg",
    seats: "Premium AC Cab",
    use: "Enjoy a clean, comfortable and premium travel experience.",
  },
  {
    name: "Family Cab",
    image: "/cars/19.jpg",
    seats: "6-7 Seater",
    use: "Best for Shirdi, Nashik, Shani Shingnapur and family sightseeing.",
  },
  {
    name: "Airport Pickup Cab",
    image: "/cars/20.jpg",
    seats: "AC Cab Service",
    use: "Reliable pickup and drop service for Shirdi Airport and railway station.",
  },
  {
    name: "Group Travel Vehicle",
    image: "/cars/22.jpg",
    seats: "Group Travel",
    use: "Comfortable vehicle option for family groups and devotional tours.",
  },
];

export default function CarSlider() {
  return (
    <section className="bg-orange-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-bold text-orange-600">Our Fleets</p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Choose Your Comfortable Cab
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-gray-600">
            Select Sedan, SUV, Innova, Tempo Traveller and premium cab options
            for Shirdi darshan, Nashik trip, airport pickup and group travel.
          </p>
        </div>

        <div className="mt-12">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            spaceBetween={24}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="car-swiper pb-14"
          >
            {cars.map((car) => (
              <SwiperSlide key={car.name}>
                <div className="group overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="relative h-64 bg-white">
                    <Image
                      src={car.image}
                      alt={car.name}
                      fill
                      quality={100}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-6 transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="border-t border-orange-100 p-6 text-center">
                    <h3 className="text-2xl font-extrabold text-gray-900">
                      {car.name}
                    </h3>

                    <p className="mt-2 font-semibold text-orange-600">
                      {car.seats}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {car.use}
                    </p>

                    <Link
                      href="/cab-booking"
                      className="mt-6 inline-block rounded-full bg-orange-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-orange-700"
                    >
                      Book This Cab
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}