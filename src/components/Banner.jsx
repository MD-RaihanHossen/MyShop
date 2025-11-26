// Banner.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import banner1 from "../assets/images/banner-1.jpg";
import banner2 from "../assets/images/banner-2.jpg";
import banner3 from "../assets/images/banner-3.jpg";

const Banner = () => {
    const banners = [banner1, banner2, banner3];

    return (
        <div className="w-full py-2 md:py-4 relative">
            <Swiper
                modules={[Navigation, Autoplay]}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                loop={true}
                navigation={{
                    nextEl: ".next-btn",
                    prevEl: ".prev-btn",
                }}
                speed={700}
                className="w-full 
          h-40
          sm:h-[180px]
          md:h-[200px]
          lg:h-[220px]
          xl:h-[250px]"
            >
                {banners.map((img, index) => (
                    <SwiperSlide
                        key={index}
                        className="w-full 
              h-40
              sm:h-[180px]
              md:h-[200px]
              lg:h-[220px]
              xl:h-[250px]"
                    >
                        <img
                            src={img}
                            className="w-full h-full object-cover rounded-xl"
                            alt="Banner"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* LEFT ARROW */}
            <button
                className="prev-btn absolute left-2 top-1/2 -translate-y-1/2
                bg-orange-500 text-white 
                  w-7 h-7 text-sm                 
                  sm:w-8 sm:h-8 sm:text-base      
                  md:w-9 md:h-9 md:text-lg        
                  lg:w-10 lg:h-10 lg:text-xl      
                  rounded-full flex items-center justify-center
                  shadow-md hover:bg-orange-600 transition z-40"
            >
                ❮
            </button>

            {/* RIGHT ARROW */}
            <button
                className="next-btn absolute right-2 top-1/2 -translate-y-1/2
                 bg-orange-500 text-white 
                   w-7 h-7 text-sm
                   sm:w-8 sm:h-8 sm:text-base
                   md:w-9 md:h-9 md:text-lg
                   lg:w-10 lg:h-10 lg:text-xl
                   rounded-full flex items-center justify-center
                   shadow-md hover:bg-orange-600 transition z-40"
            >
                ❯
            </button>
        </div>
    );
};

export default Banner;
