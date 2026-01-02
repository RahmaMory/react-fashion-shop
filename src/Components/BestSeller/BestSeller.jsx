import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Heart, ShoppingCart ,Eye } from "lucide-react";

import "swiper/css";
import "./BestSeller.css";

export default function BestSeller() {
const products = [
  {
    name: "The Edwin 025686",
    img: "/src/assets/PIXI - ENJOY EVERY STEP/imgi_358_025686-01_3_1770x (1).jpg",
    badge: "NEW",
    price: 3200,
  },
  {
    name: "The Lana 025682",
    img: "/src/assets/PIXI - ENJOY EVERY STEP/imgi_744_025681_11_1170x.jpg",
    badge: "BEST",
    price: 3500,
  },
  {
    name: "The Ruby 025621",
    img: "/src/assets/PIXI - ENJOY EVERY STEP/imgi_546_025621_3_7c8dbacb-db94-49f8-9b46-b9bcc46dc214_1880x.jpg",
    badge: "SALE",
    price: 4000,
    salePrice: 3200,
  },
  {
    name: "The Uno 01-5361",
    img: "/src/assets/PIXI - ENJOY EVERY STEP/imgi_787_01-5361-02_1_1850x.jpg",
    badge: "SALE",
    price: 3800,
    salePrice: 3000,
  },
];


  return (
    <>
       <h2 className="ms-5 mb-5 ">Best Seller :</h2>
    
    <div className="container py-5">
     <Swiper
  modules={[Autoplay]}
  spaceBetween={20}
  loop={true}
  autoplay={{
    delay: 4000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    992: { slidesPerView: 3 },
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

        {products.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="product-card shadow-sm">
              <div className="img-box">
                {/* Badge */}
                <span className={`badge-custom ${item.badge.toLowerCase()}`}>
                  {item.badge}
                </span>

                {/* Icons */}
                <div className="icon-box">
                  <button className="icon-btn">
                    <Heart size={18} />
                  </button>
                  <button className="icon-btn">
                        <Eye  size={18}/>

                  </button>
                </div>

                     <img src={item.img} alt={item.name} className="product-img" />
              </div>

              <h6 className="text-center fw-bold mt-3">{item.name}</h6>
<div className="text-center mt-2">
  {item.badge === "SALE" ? (
    <>
      <span className="text-muted text-decoration-line-through me-2">
        {item.price} EGP
      </span>
      <span className="fw-bold text-danger">
        {item.salePrice} EGP
      </span>
    </>
  ) : (
    <span className="fw-bold">
      {item.price} EGP
    </span>
  )}
</div>


<button className="btn btn-danger rounded-pill w-75 mx-auto d-block mt-3">
  Add to Cart
</button>


            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </>
  );
}
