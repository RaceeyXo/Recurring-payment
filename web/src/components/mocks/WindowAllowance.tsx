import { AppWindow } from "@/components/mocks/AppWindow";
import { Rail } from "@/components/mocks/Rail";

export function WindowAllowance() {
  return (
    <AppWindow title="Allowance" label="Example app window showing how much of an allowance has been used">
      <Rail />
      <div className="pane">
        <div className="pane-head">
          <small>Remaining of cap</small>
          <strong>
            90 <em>USDC</em>
          </strong>
        </div>
        <div className="meter" aria-hidden="true">
          <span />
        </div>
        <div className="meter-legend">
          <span>30 used</span>
          <span>120 approved</span>
        </div>
        <ul className="list">
          {[
            ["Example Studio", "10 USDC", "Period 3"],
            ["Example Studio", "10 USDC", "Period 2"],
            ["Example Studio", "10 USDC", "Period 1"],
          ].map(([name, amount, period]) => (
            <li key={period}>
              <span className="avatar a1">E</span>
              <span className="list-main">
                <b>{name}</b>
                <small>{period}</small>
              </span>
              <span className="list-amount">{amount}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="pane pane-side">
        <small>Expires at ledger</small>
        <strong className="mono">1 204 000</strong>
        <small>Token</small>
        <strong>USDC</strong>
        <small>Status</small>
        <strong className="state ok">Active</strong>
        <span className="pane-cancel">cancel()</span>
      </div>
    </AppWindow>
  );
}
