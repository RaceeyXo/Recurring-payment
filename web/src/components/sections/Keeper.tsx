import * as c from "@/content/site";
import { TiltedScreens } from "@/components/mocks/TiltedScreens";
import { Feature } from "@/components/sections/Feature";
import { Button } from "@/components/ui/Button";

export function Keeper() {
  return (
    <Feature
      tone="teal"
      icon="clock"
      {...c.keeper}
      action={
        <Button href={c.keeper.cta.href} variant="primary">
          {c.keeper.cta.label}
        </Button>
      }
    >
      <TiltedScreens />
    </Feature>
  );
}
