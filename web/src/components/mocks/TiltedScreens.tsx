import { AppWindow, Pane } from "./AppWindow";
import { LogList, Skeleton } from "./parts";

const events = [
  { chip: "created", text: "id 7 · 10 USDC · 30 days" },
  { chip: "charged", text: "id 7 · next due period 2" },
  { chip: "charged", text: "id 7 · next due period 3" },
  { chip: "charged", text: "id 4 · next due period 9" },
  { chip: "canceled", text: "id 2 · by subscriber" },
];

const dryRun = [
  { chip: "due", text: "id 7 · would call charge(7)" },
  { chip: "wait", text: "id 4 · not due" },
  { chip: "skip", text: "id 2 · inactive" },
];

const screen = "absolute w-[640px] transition-transform duration-700 ease-soft max-tab:w-[520px]";

/**
 * Two windows stacked in perspective. They flatten slightly when the parent
 * section (which carries `group/feature`) is hovered.
 */
export function TiltedScreens() {
  return (
    <div
      role="img"
      aria-label="Two example windows: an event log and a planned keeper dry run"
      className="relative h-[470px] [perspective:1600px]"
    >
      <div
        className={`${screen} left-[150px] top-0 [transform:rotateX(8deg)_rotateY(-14deg)_rotateZ(5deg)] group-hover/feature:[transform:rotateX(4deg)_rotateY(-8deg)_rotateZ(3deg)_translateY(-10px)] max-tab:left-[60px]`}
      >
        <AppWindow title="Events" label="Example event log" bodyClassName="min-h-[250px]">
          <Pane variant="wide">
            <LogList rows={events} />
          </Pane>
        </AppWindow>
      </div>
      <div
        className={`${screen} left-0 top-[170px] [transform:rotateX(8deg)_rotateY(-14deg)_rotateZ(9deg)] group-hover/feature:[transform:rotateX(4deg)_rotateY(-8deg)_rotateZ(6deg)_translateY(10px)]`}
      >
        <AppWindow title="Keeper (planned)" label="Example of a planned keeper dry run" bodyClassName="min-h-[250px]">
          <Pane variant="wide">
            <LogList rows={dryRun} />
            <Skeleton width="64%" />
            <Skeleton width="40%" />
          </Pane>
        </AppWindow>
      </div>
    </div>
  );
}
