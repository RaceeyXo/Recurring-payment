import { parallaxSpeed } from "@/lib/parallax";
import { PhoneSubscriber } from "./PhoneSubscriber";
import { WindowAllowance } from "./WindowAllowance";

/** Laptop and phone that drift at different speeds inside a <Parallax> parent. */
export function HeroDevices() {
  return (
    <div className="relative min-h-[560px] max-nav:-mr-6 max-nav:min-h-[520px]">
      <div
        className="px absolute left-[90px] top-6 w-[760px] rounded-t-[22px] bg-[#1c2338] px-2.5 pt-2.5 shadow-[0_30px_80px_rgb(0_0_0/0.5)] max-tab:left-[60px] max-tab:w-[620px]"
        style={parallaxSpeed(-28)}
      >
        <WindowAllowance chrome="rounded-t-[14px]" />
      </div>
      <div className="px absolute left-0 top-[150px] z-2" style={parallaxSpeed(46)}>
        <PhoneSubscriber />
      </div>
    </div>
  );
}
