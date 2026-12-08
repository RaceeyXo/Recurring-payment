import { Avatar, Skeleton } from "./parts";
import {
  Phone,
  PhoneAmount,
  PhoneButton,
  PhoneCard,
  PhoneFootnote,
  PhoneLine,
  PhoneParty,
  PhoneStatusBar,
} from "./Phone";

/** Wallet screen asking the subscriber to approve a capped allowance. */
export function PhoneSubscriber({ className }: { className?: string }) {
  return (
    <Phone
      className={className}
      label="Example wallet screen asking the subscriber to approve a capped allowance"
    >
      <PhoneStatusBar time="9:41" pill="Approve" />
      <PhoneCard>
        <PhoneParty avatar={<Avatar letter="E" />} name="Example Studio" caption="wants a subscription" />
        <PhoneAmount value="10" unit="USDC" caption="every 30 days" />
      </PhoneCard>
      <PhoneCard>
        <PhoneLine label="Allowance cap">120 USDC</PhoneLine>
        <PhoneLine label="Expires at ledger">1 204 000</PhoneLine>
        <PhoneLine label="First charge">on approval</PhoneLine>
      </PhoneCard>
      <PhoneCard className="py-3.5">
        <Skeleton width="72%" />
        <Skeleton width="48%" />
      </PhoneCard>
      <PhoneButton>Approve once</PhoneButton>
      <PhoneFootnote />
    </Phone>
  );
}
