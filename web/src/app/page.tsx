import { Announcement } from "@/components/layout/Announcement";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Notice } from "@/components/layout/Notice";
import {
  Band,
  Bento,
  Calls,
  Columns,
  FeatureMerchant,
  FeatureSubscriber,
  Finale,
  Hero,
  Interface,
  Interlude,
  Intro,
  Keeper,
  Limits,
  Orbit,
  Roadmap,
  Showcase,
  Stats,
  Tiles,
  UseCases,
  Values,
} from "@/components/sections";
import { Sheet } from "@/components/ui/Layout";

// A dark frame holding two white sheets with a dark interlude between them,
// then a dark closing section and the footer.
export default function HomePage() {
  return (
    <>
      <Announcement />
      <Header />
      <main>
        <Hero />
        <Sheet>
          <Values />
          <Intro />
          <Showcase />
          <UseCases />
          <Stats />
          <FeatureSubscriber />
          <Band />
        </Sheet>
        <Interlude />
        <Sheet>
          <FeatureMerchant />
          <Calls />
          <Tiles />
          <Orbit />
          <Columns />
          <Bento />
          <Interface />
          <Keeper />
          <Limits />
          <Roadmap />
        </Sheet>
        <Finale />
      </main>
      <Footer />
      <Notice />
    </>
  );
}
