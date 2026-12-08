import { DustRing } from "@/components/canvas/DustRing";
import { Header } from "@/components/layout/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <div className="sheet lost">
          <DustRing />
          <div className="lost-copy">
            <h1>This page is not due yet</h1>
            <p>Nothing lives at this address.</p>
            <a className="btn btn-outline" href="/">
              Back to the homepage
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
