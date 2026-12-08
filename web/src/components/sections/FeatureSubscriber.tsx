import * as c from "@/content/site";
import { WindowAllowance } from "@/components/mocks/WindowAllowance";
import { Feature } from "@/components/sections/Feature";

export function FeatureSubscriber() {
  return (
    <Feature tone="amber" icon="cap" {...c.featureSubscriber}>
      <WindowAllowance />
    </Feature>
  );
}
