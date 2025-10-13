"use client";

import { AniMedia, fetchSeasonal } from "@/lib/anilist";
import { AnimeCard } from "./AnimeCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useEffect, useState } from "react";
const SeasonalSection = () => {
  const [data, setData] = useState<AniMedia[]>([]);

  useEffect(() => {
    fetchSeasonal(1, 100).then(setData);
  }, []);
  return (
    <section className="relative  z-20 px-6 flex flex-col gap-5">
      <div>
        <h2 className="text-white text-xl font-semibold flex items-center gap-2 mb-4">
          Seasonal Anime
        </h2>
      </div>
      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
        className="w-full"
      >
        {" "}
        {data.map((anime) => (
          <SwiperSlide key={anime.id}>
            <AnimeCard item={anime} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default SeasonalSection;
