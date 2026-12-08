import { AppWindow } from "@/components/mocks/AppWindow";
import { Rail } from "@/components/mocks/Rail";

export function WindowSchedule() {
  const periods = [
    { n: 1, state: "Charged", tone: "ok" },
    { n: 2, state: "Charged", tone: "ok" },
    { n: 3, state: "Forfeited", tone: "miss" },
    { n: 4, state: "Forfeited", tone: "miss" },
    { n: 5, state: "Due now", tone: "due" },
    { n: 6, state: "Upcoming", tone: "next" },
  ];
  return (
    <AppWindow title="Schedule" label="Example app window with a timeline of periods: charged, forfeited, due and upcoming">
      <Rail />
      <div className="pane pane-wide">
        <div className="pane-head">
          <small>next_charge_at</small>
          <strong className="mono">period 6</strong>
        </div>
        <ol className="timeline">
          {periods.map((period) => (
            <li key={period.n} className={`tl ${period.tone}`}>
              <span className="tl-dot" />
              <span className="tl-n">Period {period.n}</span>
              <span className="tl-state">{period.state}</span>
            </li>
          ))}
        </ol>
        <p className="pane-note">
          Collected late in period 5: periods 3 and 4 are skipped, not owed.
        </p>
      </div>
    </AppWindow>
  );
}
