import { GraphQLClient, gql } from "graphql-request";

const client = new GraphQLClient("https://graphql.anilist.co");

function getCurrentSeason() {
  const month = new Date().getMonth() + 1;
  if (month >= 1 && month <= 3) return "WINTER";
  if (month >= 4 && month <= 6) return "SPRING";
  if (month >= 7 && month <= 9) return "SUMMER";
  return "FALL";
}
const SEASONAL = gql`
  query Seasonal(
    $page: Int!
    $perPage: Int!
    $season: MediaSeason
    $seasonYear: Int
  ) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME
        format_in: [TV, ONA]
        isAdult: false
        season: $season
        seasonYear: $seasonYear
        sort: POPULARITY_DESC
      ) {
        id
        siteUrl
        coverImage {
          extraLarge
          large
          color
        }
        title {
          romaji
        }
        genres
      }
    }
  }
`;

const HERO = gql`
  query Hero($page: Int!, $perPage: Int!) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME
        format_in: [TV, ONA]
        isAdult: false
        sort: TRENDING_DESC
      ) {
        id
        siteUrl
        bannerImage
        coverImage {
          extraLarge
          large
          medium
          color
        }
        title {
          romaji
          english
          native
        }
        description(asHtml: false)
        genres
        season
        seasonYear
        averageScore
        nextAiringEpisode {
          episode
          airingAt
        }
      }
    }
  }
`;

const POPULAR = gql`
  query Popular($page: Int!, $perPage: Int!) {
    Page(page: $page, perPage: $perPage) {
      media(
        type: ANIME
        format_in: [TV, ONA]
        isAdult: false
        sort: POPULARITY_DESC
      ) {
        id
        siteUrl
        coverImage {
          extraLarge
          large
          color
        }
        title {
          romaji
        }
        genres
      }
    }
  }
`;

export type AniTitle = {
  romaji: string;
  english?: string | null;
  native?: string | null;
};

export type AniCoverImage = {
  extraLarge: string;
  large?: string | null;
  medium?: string | null;
  color?: string | null;
};

export type AniNextAiring = {
  episode: number;
  airingAt: number;
};

export type AniMedia = {
  id: number;
  siteUrl: string;
  bannerImage?: string | null;
  coverImage: AniCoverImage;
  title: AniTitle;
  description?: string | null;
  genres?: string[] | null;
  season?: string | null;
  seasonYear?: number | null;
  averageScore?: number | null;
  nextAiringEpisode?: AniNextAiring | null;
};

export type HeroResponse = {
  Page: {
    media: AniMedia[];
  };
};

export type PopularResponse = {
  Page: {
    media: AniMedia[];
  };
};

export async function fetchHero(page = 1, perPage = 20) {
  const { Page } = await client.request<HeroResponse>(HERO, { page, perPage });
  return Page.media;
}

export async function fetchPopular(page = 1, perPage = 5) {
  const { Page } = await client.request<PopularResponse>(POPULAR, {
    page,
    perPage,
  });
  return Page.media;
}

type SeasonalResponse = {
  Page: {
    media: AniMedia[];
  };
};

export async function fetchSeasonal(page = 1, perPage = 10) {
  const season = getCurrentSeason();
  const seasonYear = new Date().getFullYear();

  const { Page } = await client.request<SeasonalResponse>(SEASONAL, {
    page,
    perPage,
    season,
    seasonYear,
  });

  return Page.media;
}
