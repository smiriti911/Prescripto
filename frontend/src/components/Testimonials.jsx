import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Ayush Sharma",
    text: "I have taken medical services from them. They treat so well and they are providing the best medical services.",
    image: "/user4.jpg",
  },
  {
    name: "Aditi Sharma",
    text: "Finding a doctor and booking an appointment was incredibly easy. The experience was smooth and stress-free.",
    image: "/user2.jpg",
  },
  {
    name: "Rohan Verma",
    text: "Great platform! Verified doctors, easy booking, and timely consultations. Highly recommended, very good service.",
    image: "/user3.jpg",
  },
  {
    name: "Smiriti Kapoor",
    text: "I have taken medical services from them. They treat so well and they are providing the best medical services.",
    image: "/user3.jpg",
  },
  {
    name: "Bruno Kapoor",
    text: "I have taken medical services from them. They treat so well and they are providing the best medical services.",
    image: "/user5.jpg",
  },

   {
    name: "Kim Taehyung",
    text: "I have taken medical services from them. They treat so well and they are providing the best medical services.",
    image: "/user4.jpg",
  },

   {
    name: "Jeon Jungkook",
    text: "I have taken medical services from them. They treat so well and they are providing the best medical services.",
    image: "/user2.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-lime-50 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 mb-10">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900">
            What our patients say
          </h2>
          <p className="mt-4 text-green-700 max-w-xl mx-auto">
            Real experiences from patients who found trusted doctors and booked
            appointments effortlessly.
          </p>
        </div>

        {/* Swiper */}
       <Swiper
  modules={[Pagination, Autoplay]}
  spaceBetween={30}
  slidesPerView={1}
  loop
  loopAdditionalSlides={2}
  watchOverflow={false}
  centeredSlides={true}
  autoplay={{
    delay: 3500,
    disableOnInteraction: false,
  }}
  pagination={{ clickable: true }}
  breakpoints={{
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
  className="testimonial-swiper"
>

          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <TestimonialCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}

function TestimonialCard({ name, text, image }) {
  return (
    <div
      className="group bg-green-800 rounded-2xl p-6 shadow-md
      transition-all duration-500
      hover:shadow-2xl hover:-translate-y-2
      border border-green-100 mb-10 mt-5"
    >
      {/* User */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-lime-50">{name}</p>
          <div className="flex text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
        </div>
      </div>

      {/* Text */}
      <p className="text-sm text-lime-100 leading-relaxed">
        “{text}”
      </p>
    </div>
  );
}
