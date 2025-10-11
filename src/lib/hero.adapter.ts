type HeroItem = {
	id: number;
	title: string;
	banner: string | null;
	cover: string;
	url: string;
	genres: string[];
	score?: number | null;
	year?: number | null;
	next?: { episode: number; airingAt: number } | null;
	description?: string | null;
};

type AniMedia = {
	id: number;
	title?: { english?: string | null; romaji?: string | null } | null;
	bannerImage?: string | null;
	coverImage?: { extraLarge?: string | null } | null;
	siteUrl?: string | null;
	genres?: string[] | null;
	averageScore?: number | null;
	seasonYear?: number | null;
	nextAiringEpisode?: { episode: number; airingAt: number } | null;
	description?: string | null;
};

export function toHeroItems(media: AniMedia[]): HeroItem[] {
	return media.map((m) => ({
		id: m.id,
		title: m.title?.english ?? m.title?.romaji ?? "Untitled",
		banner: m.bannerImage ?? null,
		cover: m.coverImage?.extraLarge ?? "",
		url: m.siteUrl ?? "#",
		genres: m.genres ?? [],
		score: m.averageScore ?? null,
		year: m.seasonYear ?? null,
		next: m.nextAiringEpisode ?? null,
		description: m.description ?? null,
	}));
}
