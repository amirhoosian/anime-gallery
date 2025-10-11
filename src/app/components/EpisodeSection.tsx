import { fetchHero } from "@/lib/anilist";
import { EpisodeCard } from "./EpisodeCard";

const EpisodeSection = async () => {
  const data = await fetchHero(1, 10);
  return (
    <section className="relative  z-20 px-6 flex flex-col gap-5">
      <div>
        <h2 className="text-white text-xl font-semibold flex items-center gap-2 mb-4">
          New Episodes
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
        {" "}
        {data.map((anime) => (
          <EpisodeCard key={anime.id} item={anime} />
        ))}
      </div>
      <div className="mt-6 flex  w-full">
        <button className="bg-indigo-950 hover:bg-indigo-900 text-white px-6 py-2 rounded-md font-medium transition-colors w-full">
          Load More Posts
        </button>
      </div>
    </section>
  );
};

export default EpisodeSection;
