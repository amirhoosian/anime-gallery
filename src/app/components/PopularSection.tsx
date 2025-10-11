import { fetchPopular } from "@/lib/anilist";
import { AnimeCard } from "./AnimeCard";

export const PopularSection = async () => {
  const data = await fetchPopular(1, 5);

  return (
    <section className="relative  z-20 px-6 flex flex-col gap-5">
      <div>
        <h2 className="text-white text-xl font-semibold flex items-center gap-2 mb-4">
          Popular Anime
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {data.map((anime) => (
          <AnimeCard key={anime.id} item={anime} />
        ))}
      </div>
    </section>
  );
};

export default PopularSection;
