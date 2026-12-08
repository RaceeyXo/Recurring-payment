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

// The page is a dark frame holding two white "sheets" with a dark interlude
// between them, then a dark closing section and footer.
export default function HomePage() {
  return (
    <>
      <Announcement />
      <Header />
      <main>
        <Hero />
        <div className="sheet">
          <Values />
          <Intro />
          <Showcase />
          <UseCases />
          <Stats />
          <FeatureSubscriber />
          <Band />
        </div>
        <Interlude />
        <div className="sheet">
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
        </div>
        <Finale />
      </main>
      <Footer />
      <Notice />
    </>
  );
}
