import { getHeroPosts, getPostsByLabel } from "@/lib/data";
import Image from "next/image";
import { HeroSection } from "./components/Hero";

export default async function Home() {
  const heroSlides = await getHeroPosts();
  const episode = await getPostsByLabel("Naruto Shippuden");

  return (
    <div>
      <HeroSection sliders={heroSlides} episode={episode} />
    </div>
  );
}
