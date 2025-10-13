import { HeroSection } from "./components/Hero";
import { CardSection } from "./components/CardSection";
import EpisodeSection from "./components/EpisodeSection";
import { fetchHero } from "../lib/anilist";
import SeasonalSection from "./components/SeasonalSection";
import { Footer } from "./components/Footer";
import { PopularSection } from "./components/PopularSection";

export default async function Home() {
  // Fetch data from AniList API
  const sliders = await fetchHero(1, 5); // Get first page, 5 items
  const cardData = await fetchHero(1, 20); // Get data for cards

  return (
    <div>
      <HeroSection sliders={sliders} />
      <CardSection data={cardData} />
      <EpisodeSection />
      <PopularSection />
      <SeasonalSection />
      <Footer />
    </div>
  );
}
