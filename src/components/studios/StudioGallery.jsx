"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function StudioGallery({ images, title }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      loop={images.length > 1}
      className="h-[300px] overflow-hidden rounded-xl sm:h-[450px]"
    >
      {images.map((image, index) => (
        <SwiperSlide key={`${image}-${index}`}>
          <div className="relative h-full w-full">
            <Image
              src={image}
              alt={`${title} photo ${index + 1}`}
              fill
              priority={index === 0}
              unoptimized
              className="object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
