import { Phone } from "@/components/mocks/Phone";

export function PhoneMerchant() {
  const rows = [
    { period: "Period 3", state: "Due now", tone: "due" },
    { period: "Period 2", state: "Charged", tone: "ok" },
    { period: "Period 1", state: "Charged", tone: "ok" },
  ];
  return (
    <Phone label="Example merchant screen listing charged periods and one that is due">
      <div className="ph-top">
        <span>10:16</span>
        <span className="ph-pill">ID 7</span>
      </div>
      <div className="ph-card">
        <div className="ph-row">
          <span className="avatar a2">S</span>
          <div>
            <b>Subscriber G...4QX</b>
            <small>active</small>
          </div>
        </div>
        <div className="ph-amount">
          20 <em>USDC</em>
          <small>collected so far</small>
        </div>
      </div>
      <div className="ph-card">
        {rows.map((row) => (
          <div className="ph-line" key={row.period}>
            <span>{row.period}</span>
            <b className={`state ${row.tone}`}>{row.state}</b>
          </div>
        ))}
      </div>
      <div className="ph-button ph-pulse">charge(7)</div>
      <div className="ph-foot">Example data</div>
    </Phone>
  );
}
