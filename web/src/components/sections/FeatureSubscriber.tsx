import { WindowAllowance } from "@/components/mocks/WindowAllowance";
import { featureSubscriber } from "@/content/site";
import { bleedWindow, Feature } from "./Feature";

export function FeatureSubscriber() {
  return (
    <Feature tone="amber" icon="cap" {...featureSubscriber}>
      <WindowAllowance chrome={bleedWindow} />
    </Feature>
  );
}
