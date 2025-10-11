"use client";

import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Image from "next/image";
import { AniMedia } from "../../lib/anilist";

interface Episode {
  slug?: string;
  coverUrl?: string;
  title: string;
  publishedAt?: string;
}

interface HeroSectionProps {
  sliders?: AniMedia[];
  episode?: Episode[];
}

export const HeroSection = ({ sliders = [] }: HeroSectionProps) => {
  if (!sliders.length) return null;

  return (
    <section className="w-full relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, A11y]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={sliders.length > 1}
        className="h-[420px] md:h-[560px] xl:h-[740px]"
        role="region"
        aria-label="Featured content slider"
      >
        {sliders.map((it, idx) => (
          <SwiperSlide key={it.id ?? idx} className="relative">
            <article className="w-full h-full">
              <Image
                src={it.coverImage.extraLarge}
                alt={it.title.romaji}
                fill
                priority={idx === 0}
                className="object-cover inset-0 absolute"
                sizes="100vw"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
              <div className="relative z-10 h-full flex items-center">
                <div className="px-6 md:px-10 max-w-xl text-white">
                  <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">
                    {it.title.romaji}
                  </h1>

                  {it.genres?.length ? (
                    <p className="mt-2 text-sm opacity-80">
                      {it.genres.slice(0, 3).join(" / ")}
                    </p>
                  ) : null}

                  {it.description ? (
                    <p className="mt-3 md:mt-4 text-sm md:text-base opacity-90 line-clamp-3 md:line-clamp-4">
                      {it.description}
                    </p>
                  ) : null}

                  <a
                    href={it.siteUrl}
                    className="mt-5 inline-flex items-center rounded-md bg-red-600 hover:bg-red-700 px-5 py-3 font-semibold transition-colors"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};
