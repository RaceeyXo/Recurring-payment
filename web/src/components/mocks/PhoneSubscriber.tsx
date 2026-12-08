import { Phone } from "@/components/mocks/Phone";

export function PhoneSubscriber() {
  return (
    <Phone label="Example wallet screen asking the subscriber to approve a capped allowance">
      <div className="ph-top">
        <span>9:41</span>
        <span className="ph-pill">Approve</span>
      </div>
      <div className="ph-card">
        <div className="ph-row">
          <span className="avatar a1">E</span>
          <div>
            <b>Example Studio</b>
            <small>wants a subscription</small>
          </div>
        </div>
        <div className="ph-amount">
          10 <em>USDC</em>
          <small>every 30 days</small>
        </div>
      </div>
      <div className="ph-card">
        <div className="ph-line">
          <span>Allowance cap</span>
          <b>120 USDC</b>
        </div>
        <div className="ph-line">
          <span>Expires at ledger</span>
          <b>1 204 000</b>
        </div>
        <div className="ph-line">
          <span>First charge</span>
          <b>on approval</b>
        </div>
      </div>
      <div className="ph-card ph-quiet">
        <span className="skeleton" style={{ width: "72%" }} />
        <span className="skeleton" style={{ width: "48%" }} />
      </div>
      <div className="ph-button">Approve once</div>
      <div className="ph-foot">Example data</div>
    </Phone>
  );
}
