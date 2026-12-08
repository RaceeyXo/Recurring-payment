import { AppWindow, Pane, PaneFigure, Rail } from "./AppWindow";
import { Avatar, stateText } from "./parts";

const payments = ["Period 3", "Period 2", "Period 1"];

const sideLabel = "text-muted";
const sideValue = "mb-3 text-[17px]";

/** App window showing how much of an allowance has been used. */
export function WindowAllowance({ chrome }: { chrome?: string }) {
  return (
    <AppWindow
      title="Allowance"
      chrome={chrome}
      label="Example app window showing how much of an allowance has been used"
    >
      <Rail />
      <Pane>
        <PaneFigure caption="Remaining of cap">
          90 <em className="text-[13px] not-italic text-muted">USDC</em>
        </PaneFigure>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#eceef3]" aria-hidden="true">
          <span className="meter-fill block h-full w-1/4 origin-left rounded-[inherit] bg-linear-to-r from-iris to-[#9a8cff]" />
        </div>
        <div className="-mt-2 flex justify-between text-[11px] text-muted">
          <span>30 used</span>
          <span>120 approved</span>
        </div>
        <ul className="grid gap-0.5">
          {payments.map((period) => (
            <li key={period} className="flex items-center gap-2.5 rounded-[10px] p-2 first:bg-[#f4f5f9]">
              <Avatar letter="E" />
              <span className="grid leading-[1.2]">
                <b>Example Studio</b>
                <small className="text-muted">{period}</small>
              </span>
              <span className="ml-auto font-semibold">10 USDC</span>
            </li>
          ))}
        </ul>
      </Pane>
      <Pane variant="side">
        <small className={sideLabel}>Expires at ledger</small>
        <strong className={`${sideValue} font-mono tracking-[-0.02em]`}>1 204 000</strong>
        <small className={sideLabel}>Token</small>
        <strong className={sideValue}>USDC</strong>
        <small className={sideLabel}>Status</small>
        <strong className={`${sideValue} ${stateText.ok}`}>Active</strong>
        <span className="mt-auto self-start rounded-[9px] border border-[#f3c5c0] px-3 py-1.5 font-mono text-xs text-[#c9463a]">
          cancel()
        </span>
      </Pane>
    </AppWindow>
  );
}
