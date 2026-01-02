import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination ,Autoplay } from 'swiper/modules';
import './Swipper.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Swipper() {
  return (
    <div className="container-fluid p-0">
  <div className="row g-0">
    <div className="col-12">
 <Swiper
  spaceBetween={50}
  slidesPerView={1}
  navigation
  pagination={{ clickable: true }}
  autoplay={{
    delay: 3000,            
    disableOnInteraction: false
  }}
  loop={true}
  modules={[Navigation, Pagination, Autoplay]}
>

      <SwiperSlide>
        <img src="/src/assets/PIXI - ENJOY EVERY STEP/imgi_35_desktop-banner-compressed.jpg" alt=""   className="img-fluid w-100" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/src/assets/PIXI - ENJOY EVERY STEP/imgi_33_desktop_2.png" alt=""   className="img-fluid w-100" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="/src/assets/PIXI - ENJOY EVERY STEP/imgi_25_website-banner-desktop-1_1.png" alt="" className="img-fluid w-100" />
      </SwiperSlide>
    </Swiper>
    </div>
  </div>
</div>
  );
}
