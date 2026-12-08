import { AppWindow, Pane, PaneFigure, Rail } from "./AppWindow";
import { stateText, type StateTone } from "./parts";

const periods: { n: number; state: string; tone: StateTone }[] = [
  { n: 1, state: "Charged", tone: "ok" },
  { n: 2, state: "Charged", tone: "ok" },
  { n: 3, state: "Forfeited", tone: "miss" },
  { n: 4, state: "Forfeited", tone: "miss" },
  { n: 5, state: "Due now", tone: "due" },
  { n: 6, state: "Upcoming", tone: "next" },
];

/** App window with a timeline of periods: charged, forfeited, due and upcoming. */
export function WindowSchedule({ chrome }: { chrome?: string }) {
  return (
    <AppWindow
      title="Schedule"
      chrome={chrome}
      label="Example app window with a timeline of periods: charged, forfeited, due and upcoming"
    >
      <Rail />
      <Pane variant="wide">
        <PaneFigure caption="next_charge_at" mono>
          period 6
        </PaneFigure>
        {/* Row and dot styles live in globals.css (.tl): the connecting line is a pseudo-element. */}
        <ol>
          {periods.map((period) => (
            <li key={period.n} className={`tl tl-${period.tone}`}>
              <span className="tl-dot" />
              <span>Period {period.n}</span>
              <span className={`${stateText[period.tone]} ${period.tone === "due" ? "font-bold" : ""}`}>
                {period.state}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-auto rounded-[10px] bg-[#f4f5f9] px-3 py-2.5 text-xs text-[#5d6068]">
          Collected late in period 5: periods 3 and 4 are skipped, not owed.
        </p>
      </Pane>
    </AppWindow>
  );
}
