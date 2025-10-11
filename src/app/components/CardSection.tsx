"use client";
import { AnimeCard } from "./AnimeCard";
import { AniMedia } from "../../lib/anilist";

type Props = { data: AniMedia[] };

export const CardSection = ({ data }: Props) => {
  return (
    <section className="relative transform -translate-y-36 z-20 px-6 flex flex-col gap-5">
      <div className="px-0.5 flex  ">
        <h1 className="text-white text-2xl">Top Picks for You</h1>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {data.map((anime) => (
          <AnimeCard key={anime.id} item={anime} />
        ))}
      </div>
    </section>
  );
};
