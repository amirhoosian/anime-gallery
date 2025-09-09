"use client";

import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Slider {
  slug?: string;
  coverUrl?: string;
  title: string;
  excerpt?: string;
  sourceUrl?: string;
  publishedAt?: string;
}

interface Episode {
  slug?: string;
  coverUrl?: string;
  title: string;
  publishedAt?: string;
}

interface HeroSectionProps {
  sliders?: Slider[];
  episode?: Episode[];
}

export const HeroSection = ({
  sliders = [],
  episode = [],
}: HeroSectionProps) => {
  if (!sliders.length) return null;

  const timeFmt = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC", // یا مثلاً timeZone: "Asia/Tehran"
  });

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
        {sliders.map((s, i) => (
          <SwiperSlide key={s.slug || i}>
            <article className="relative w-full h-full">
              {/* عکس بک‌گراند */}
              <img
                src={s.coverUrl || "/fallback-hero.jpg"}
                alt={s.title || "Hero image"}
                className="absolute inset-0 w-full h-full object-cover"
                loading={i === 0 ? "eager" : "lazy"}
              />

              {/* لایه گرادینت روی عکس برای وضوح متن */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/55 to-transparent" />

              {/* متن روی عکس */}
              <div className="relative z-10 h-full flex items-center">
                <div className="px-6 md:px-10 max-w-xl text-white">
                  <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">
                    {s.title}
                  </h1>

                  {s.excerpt && (
                    <p className="mt-3 md:mt-4 text-sm md:text-base opacity-90 line-clamp-3 md:line-clamp-4">
                      {s.excerpt}
                    </p>
                  )}

                  <div className="mt-5 flex items-center gap-3">
                    <a
                      href={s.sourceUrl || (s.slug ? `/posts/${s.slug}` : "#")}
                      className="inline-flex items-center gap-2 rounded-md bg-red-600 hover:bg-red-700 px-5 py-3 font-semibold transition-colors"
                      aria-label={`Read more about ${s.title}`}
                    >
                      ▶ READ MORE
                    </a>

                    {s.publishedAt && (
                      <span className="text-xs md:text-sm opacity-70">
                        {timeFmt.format(new Date(s.publishedAt))}{" "}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="px-6 md:px-10 mt-8">
        <h2 className="text-2xl font-bold mb-6">Naruto Shippuden Episodes</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {episode.map((ep, idx) => (
            <article key={ep.slug || idx} className="flex items-center gap-4">
              <img
                src={ep.coverUrl || "/placeholder.svg"}
                alt={ep.title}
                className="w-32 h-20 object-cover rounded bg-neutral-800"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm md:text-base line-clamp-1">
                  {ep.title}
                </h3>
                {ep.publishedAt && (
                  <time className="text-xs text-neutral-400">
                    {timeFmt.format(new Date(ep.publishedAt))}
                  </time>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
