import { TiltedScreens } from "@/components/mocks/TiltedScreens";
import { Button } from "@/components/ui/Button";
import { keeper } from "@/content/site";
import { Feature } from "./Feature";

export function Keeper() {
  return (
    <Feature
      tone="teal"
      icon="clock"
      tag={keeper.tag}
      title={keeper.title}
      lede={keeper.lede}
      action={
        <Button href={keeper.cta.href} variant="primary">
          {keeper.cta.label}
        </Button>
      }
    >
      <TiltedScreens />
    </Feature>
  );
}
