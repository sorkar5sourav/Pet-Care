// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Navigation, Autoplay } from "swiper/modules";

export default function HeroSlider() {
  return (
    <>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        navigation={true}
        modules={[Navigation, Autoplay]}
        className="mySwiper my-5 md:my-10 "
      >
        <SwiperSlide>
          <img src="https://i.ibb.co.com/Ld4pr6wy/BD-Petcare-1.png" alt="" />
        </SwiperSlide>{" "}
        <SwiperSlide>
          <img
            src="https://i.ibb.co.com/Zp8JMc4r/Gemini-Generated-Image-hdostjhdostjhdos.png"
            alt=""
          />
        </SwiperSlide>{" "}
        <SwiperSlide>
          <img src="https://i.ibb.co.com/vvsFDCx7/BD-Petcare-2.png" alt="" />
        </SwiperSlide>{" "}
        <SwiperSlide>
          <img
            src="https://i.ibb.co.com/s95wC8BX/Gemini-Generated-Image-sd6cnfsd6cnfsd6c.png"
            alt=""
          />
        </SwiperSlide>{" "}
        <SwiperSlide>
          <img src="https://i.ibb.co.com/Jw2535tS/BD-Petcare-3.png" alt="" />
        </SwiperSlide>{" "}
      </Swiper>
    </>
  );
}
