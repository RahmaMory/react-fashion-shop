import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css/navigation";
import {Star } from "lucide-react";

import "swiper/css";

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah M.",
      text: "The quality is amazing! This was my first online order and I’m honestly very impressed. Will definitely order again.",
      rating: 5,
          avatar: "/src/assets/PIXI - ENJOY EVERY STEP/adventurer-1766440629108.png",

    },
    {
      name: "Nour A.",
      text: "Very comfortable and stylish. The size runs slightly small, but overall a great purchase.",
      rating: 4, 
         avatar: "/src/assets/PIXI - ENJOY EVERY STEP/undraw_pic-profile_nr49.png",

    },
    {
      name: "Mona K.",
      text: "Packaging was neat and delivery was on time. The material feels premium and worth the price.",
      rating: 4.5,
          avatar: "/src/assets/PIXI - ENJOY EVERY STEP/Open Peeps - Avatar.png",

    },
    {
      name: "Aya S.",
      text: "Looks even better in real life than in the photos. The color is exactly as shown.",
      rating: 5,
          avatar: "/src/assets/PIXI - ENJOY EVERY STEP/Open Peeps - Avatar (1).png",

    },
  ];

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;

    return (
      <div className="d-flex justify-content-center gap-1 text-warning">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} size={16} fill="gold" stroke="gold" />
        ))}
        {halfStar && (
          <Star size={16} fill="gold" stroke="gold" opacity={0.5} />
        )}
      </div>
    );
  };

  return (
    <>
          <h3 className="ms-5 mt-5 mb-4">Customer Reviews :</h3>
  <div className="container py-5">

      <Swiper
  modules={[Autoplay, Navigation]}
  spaceBetween={20}
  loop={true}
  autoplay={{
    delay: 3500,
    disableOnInteraction: false,
  }}
  navigation={true}
  breakpoints={{
  
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
   
  }}
  onSwiper={(swiper) => {
    swiper.el.addEventListener("mouseenter", () => {
      swiper.autoplay.stop();
    });
    swiper.el.addEventListener("mouseleave", () => {
      swiper.autoplay.start();
    });
  }}
>

        {reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <div className="rounded-2 card shadow-sm p-4 h-100 d-flex flex-column text-center">
  {renderStars(review.rating)}
    {/* Avatar */}
  <img
    src={review.avatar}
    alt={review.name}
    className="rounded-circle mx-auto mt-3"
    width={60}
    height={60}
  />

  <p className="mt-3 text-muted fst-italic flex-grow-1" >
    “{review.text}”
  </p>

  <h6 className="fw-bold mb-0">{review.name}</h6>
  <small className="text-muted">Verified Buyer</small>
</div>

          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    
    </>
  
  );
}
