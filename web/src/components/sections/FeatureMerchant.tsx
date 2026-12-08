import { WindowSchedule } from "@/components/mocks/WindowSchedule";
import { featureMerchant } from "@/content/site";
import { bleedWindow, Feature } from "./Feature";

export function FeatureMerchant() {
  return (
    <Feature tone="violet" icon="arrows" {...featureMerchant}>
      <WindowSchedule chrome={bleedWindow} />
    </Feature>
  );
}
