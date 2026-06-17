"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    title: "Book Your Shirdi Sai Baba Tour With Comfort",
    subtitle: "Trusted Shirdi Travel Agency",
    description:
      "We provide Shirdi tour packages, cab booking, hotel booking, family trips, group tours, and complete travel assistance.",
    image: "/posters/Shirdi-Sai-Baba-Temple.jpg",
    primaryButton: "View Packages",
    primaryLink: "/packages",
    secondaryButton: "Book Now",
    secondaryLink: "/contact",
  },
  {
    title: "Sai Baba Samadhi Mandir Darshan",
    subtitle: "Peaceful Darshan Travel Experience",
    description:
      "Plan your Shirdi darshan with comfortable cab service, hotel support, and local sightseeing guidance.",
    image: "/posters/Sai-Baba-Samadhi-Mandir.jpg",
    primaryButton: "Explore Packages",
    primaryLink: "/packages",
    secondaryButton: "Enquire Now",
    secondaryLink: "/contact",
  },
  {
    title: "Khandoba Mandir & Local Sightseeing",
    subtitle: "Explore Famous Places Near Shirdi",
    description:
      "Visit Khandoba Mandir, Lendi Baug, Samadhi Mandir, Wet N Joy Water Park, and nearby attractions.",
    image: "/posters/Khandoba-Mandir.jpg",
    primaryButton: "Local Sightseeing",
    primaryLink: "/packages",
    secondaryButton: "Book Cab",
    secondaryLink: "/cab-booking",
  },
  {
    title: "Lendi Baug Shirdi Visit",
    subtitle: "Spiritual and Peaceful Destination",
    description:
      "Enjoy a comfortable local Shirdi tour with family-friendly cab service and complete travel support.",
    image: "/posters/Lendi-Baug.jpg",
    primaryButton: "View Gallery",
    primaryLink: "/gallery",
    secondaryButton: "Contact Us",
    secondaryLink: "/contact",
  },
  {
    title: "Wet N Joy Water Park Shirdi",
    subtitle: "Fun Destination for Families",
    description:
      "Add Water Park visit to your Shirdi family package with cab, hotel, and travel assistance.",
    image: "/posters/Wet-N-Joy-Water-Park.jpg",
    primaryButton: "Family Package",
    primaryLink: "/packages",
    secondaryButton: "Enquire Now",
    secondaryLink: "/contact",
  },
];

export default function HeroSection() {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        loop={true}
        className="h-[85vh] min-h-[560px] w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-[85vh] min-h-[560px] w-full">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/55" />

              <div className="absolute inset-0 flex items-center px-6">
                <div className="mx-auto w-full max-w-7xl">
                  <div className="max-w-3xl text-white">
                    <p className="mb-4 inline-block rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold">
                      {slide.subtitle}
                    </p>

                    <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                      {slide.title}
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-orange-50">
                      {slide.description}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        href={slide.primaryLink}
                        className="rounded-full bg-orange-600 px-8 py-3 font-semibold text-white transition hover:bg-orange-700"
                      >
                        {slide.primaryButton}
                      </Link>

                      <Link
                        href={slide.secondaryLink}
                        className="rounded-full border border-white px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-orange-700"
                      >
                        {slide.secondaryButton}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}