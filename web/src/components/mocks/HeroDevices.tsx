import { type CSSProperties } from "react";
import { PhoneSubscriber } from "@/components/mocks/PhoneSubscriber";
import { WindowAllowance } from "@/components/mocks/WindowAllowance";

export function HeroDevices() {
  return (
    <div className="devices">
      <div className="laptop px" style={{ "--speed": "-28px" } as CSSProperties}>
        <WindowAllowance />
      </div>
      <div className="devices-phone px" style={{ "--speed": "46px" } as CSSProperties}>
        <PhoneSubscriber />
      </div>
    </div>
  );
}
