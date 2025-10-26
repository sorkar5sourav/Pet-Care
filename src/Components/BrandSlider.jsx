import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Autoplay } from "swiper/modules";

export default function BrandSlider() {
  const images = [
    "https://bdpetcare.com/backend/images/brand/1741190821.jpg",
    "https://bdpetcare.com/backend/images/brand/1741190801.webp",
    "https://bdpetcare.com/backend/images/brand/1741190711.jpg",
    "https://bdpetcare.com/backend/images/brand/1741190677.png",
    "https://bdpetcare.com/backend/images/brand/1741190603.png",
    "https://bdpetcare.com/backend/images/brand/1741190570.png",
    "https://bdpetcare.com/backend/images/brand/1741190541.png",
    "https://bdpetcare.com/backend/images/brand/1741105886.png",
    "https://bdpetcare.com/backend/images/brand/1741105907.png",
    "https://bdpetcare.com/backend/images/brand/1741188133.png",
    "https://bdpetcare.com/backend/images/brand/1741188092.jpg",
    "https://bdpetcare.com/backend/images/brand/1741187762.jpg",
    "https://bdpetcare.com/backend/images/brand/1741187508.jpg",

    "https://bdpetcare.com/backend/images/brand/1741105948.png",
    "https://bdpetcare.com/backend/images/brand/1741187461.jpg",
    "https://bdpetcare.com/backend/images/brand/1741106201.jpg",
    "https://bdpetcare.com/backend/images/brand/1741106861.png",
    "https://bdpetcare.com/backend/images/brand/1741106819.jpg",
    "https://bdpetcare.com/backend/images/brand/1741106727.png",
    "https://bdpetcare.com/backend/images/brand/1741106662.png",
    "https://bdpetcare.com/backend/images/brand/1741106622.webp",
    "https://bdpetcare.com/backend/images/brand/1741106589.png",
    "https://bdpetcare.com/backend/images/brand/1741106535.png",
    "https://bdpetcare.com/backend/images/brand/1741106481.png",
    "https://bdpetcare.com/backend/images/brand/1741106387.png",
    "https://bdpetcare.com/backend/images/brand/1741106356.jpg",
  ];

  return (
    <>
      <Swiper
        slidesPerView={6}
        spaceBetween={20}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        modules={[Autoplay]}
        className="mySwiper bg-white rounded-xl border-gray-400 flex justify-between items-center mb-10 border"
      >
        {images.map((image, i) => (
          <SwiperSlide key={i}>
            <img
              src={image}
              className="my-6 max-h-15 "
              alt={`Brand ${i + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
