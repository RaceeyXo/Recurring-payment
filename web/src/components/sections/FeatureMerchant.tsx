import * as c from "@/content/site";
import { WindowSchedule } from "@/components/mocks/WindowSchedule";
import { Feature } from "@/components/sections/Feature";

export function FeatureMerchant() {
  return (
    <Feature tone="violet" icon="arrows" {...c.featureMerchant}>
      <WindowSchedule />
    </Feature>
  );
}
