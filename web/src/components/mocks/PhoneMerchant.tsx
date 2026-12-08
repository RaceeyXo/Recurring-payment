import { Avatar, stateText, type StateTone } from "./parts";
import {
  Phone,
  PhoneAmount,
  PhoneButton,
  PhoneCard,
  PhoneFootnote,
  PhoneParty,
  PhoneStatusBar,
} from "./Phone";

const periods: { period: string; state: string; tone: StateTone }[] = [
  { period: "Period 3", state: "Due now", tone: "due" },
  { period: "Period 2", state: "Charged", tone: "ok" },
  { period: "Period 1", state: "Charged", tone: "ok" },
];

/** Merchant screen listing charged periods and one that is due. */
export function PhoneMerchant({ className }: { className?: string }) {
  return (
    <Phone className={className} label="Example merchant screen listing charged periods and one that is due">
      <PhoneStatusBar time="10:16" pill="ID 7" />
      <PhoneCard>
        <PhoneParty avatar={<Avatar letter="S" tone="cool" />} name="Subscriber G...4QX" caption="active" />
        <PhoneAmount value="20" unit="USDC" caption="collected so far" />
      </PhoneCard>
      <PhoneCard>
        {periods.map((row) => (
          <div key={row.period} className="flex justify-between text-[#5d6068]">
            <span>{row.period}</span>
            <b className={stateText[row.tone]}>{row.state}</b>
          </div>
        ))}
      </PhoneCard>
      <PhoneButton pulse>charge(7)</PhoneButton>
      <PhoneFootnote />
    </Phone>
  );
}
