import { AppWindow } from "@/components/mocks/AppWindow";

export function TiltedScreens() {
  const events = [
    ["created", "id 7 · 10 USDC · 30 days"],
    ["charged", "id 7 · next due period 2"],
    ["charged", "id 7 · next due period 3"],
    ["charged", "id 4 · next due period 9"],
    ["canceled", "id 2 · by subscriber"],
  ];
  return (
    <div className="tilted" role="img" aria-label="Two example windows: an event log and a planned keeper dry run">
      <div className="tilted-a">
        <AppWindow title="Events" label="Example event log">
          <div className="pane pane-wide">
            <ul className="log">
              {events.map(([name, detail], i) => (
                <li key={i}>
                  <span className={`tagchip ${name}`}>{name}</span>
                  <span className="mono">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </AppWindow>
      </div>
      <div className="tilted-b">
        <AppWindow title="Keeper (planned)" label="Example of a planned keeper dry run">
          <div className="pane pane-wide">
            <ul className="log">
              <li>
                <span className="tagchip due">due</span>
                <span className="mono">id 7 · would call charge(7)</span>
              </li>
              <li>
                <span className="tagchip next">wait</span>
                <span className="mono">id 4 · not due</span>
              </li>
              <li>
                <span className="tagchip next">skip</span>
                <span className="mono">id 2 · inactive</span>
              </li>
            </ul>
            <span className="skeleton" style={{ width: "64%" }} />
            <span className="skeleton" style={{ width: "40%" }} />
          </div>
        </AppWindow>
      </div>
    </div>
  );
}
