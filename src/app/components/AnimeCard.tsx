import Image from "next/image";
import { AniMedia } from "../../lib/anilist";

type Props = { item: AniMedia };

export const AnimeCard = ({ item }: Props) => {
  return (
    <a
      href={item.siteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-zinc-900 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-transform hover:-translate-y-2"
    >
      <div className="relative w-full aspect-[2/3]">
        <Image
          src={item.coverImage.large || item.coverImage.extraLarge}
          alt={item.title.romaji}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
        />
      </div>

      <div className="p-3">
        <h3 className="text-white font-semibold truncate group-hover:text-red-500 transition-colors">
          {item.title.romaji}
        </h3>
        <p className="text-gray-400 text-sm mt-1">
          {item.genres?.slice(0, 2).join(" / ")}
        </p>
      </div>
    </a>
  );
};
