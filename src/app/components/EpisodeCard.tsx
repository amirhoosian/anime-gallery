import Image from "next/image";
import { AniMedia } from "@/lib/anilist";

interface Props {
  item: AniMedia;
}

export const EpisodeCard = ({ item }: Props) => {
  const airing = item.nextAiringEpisode;

  return (
    <div className="group flex items-center justify-between bg-transparent hover:bg-white/5 rounded-lg p-2 transition-all">
      <div className="relative w-20 h-12 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.coverImage.medium || item.coverImage.large!}
          alt={item.title.romaji}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 mx-3">
        <h3 className="text-white font-semibold text-sm truncate group-hover:text-red-500 transition-colors">
          {item.title.romaji}
        </h3>

        <p className="text-gray-400 text-xs truncate flex items-center gap-1">
          <span className="text-red-500">▶</span>
          {item.genres?.[0] || "Unknown"}
        </p>

        <p className="text-gray-500 text-xs truncate">By Rian Seo</p>
      </div>

      <div className="text-teal-400 text-xs flex-shrink-0">
        {airing
          ? new Date(airing.airingAt * 1000).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          : "--:--"}
      </div>
    </div>
  );
};
