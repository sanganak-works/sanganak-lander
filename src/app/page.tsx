import { HomeHero } from "@/components/home-hero";
import { HomeProduct } from "@/components/home-product";
import { Nav } from "@/components/nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <HomeHero />
        <HomeProduct />
      </main>
    </>
  );
}
