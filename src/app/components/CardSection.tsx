"use client";
import { AnimeCard } from "./AnimeCard";
import { AniMedia } from "../../lib/anilist";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

type Props = { data: AniMedia[] };

export const CardSection = ({ data }: Props) => {
  return (
    <section className="md:relative md:transform md:-translate-y-36 md:z-20 px-6 flex flex-col gap-5">
      <div className="px-0.5 flex  ">
        <h1 className="text-white text-2xl">Top Picks for You</h1>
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
        {data.map((anime) => (
          <SwiperSlide key={anime.id}>
            <AnimeCard item={anime} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
