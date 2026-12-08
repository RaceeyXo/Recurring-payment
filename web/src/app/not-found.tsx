import { DustRing } from "@/components/canvas/DustRing";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Layout";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <Sheet className="grid min-h-[calc(100vh-72px)] place-items-center">
          <DustRing />
          <div className="relative grid justify-items-center gap-2.5 text-center">
            <h1 className="text-[27px] font-semibold tracking-[-0.03em]">This page is not due yet</h1>
            <p>Nothing lives at this address.</p>
            <Button href="/" className="mt-3">
              Back to the homepage
            </Button>
          </div>
        </Sheet>
      </main>
    </>
  );
}
