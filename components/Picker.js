"use client";
import { useState } from "react";

const needs = [
  { id: "cloud", label: "Move to the cloud", scope: "Audit your servers, plan the move, migrate with no more than an hour of downtime, then hand over runbooks.", time: "4–8 weeks", team: "2 engineers" },
  { id: "security", label: "Pass a security review", scope: "Close the gaps customers ask about: SSO, device management, backups, and a written incident plan.", time: "3–6 weeks", team: "1 engineer + 1 lead" },
  { id: "software", label: "Build a custom tool", scope: "Scope, design and ship an internal app or customer portal in two-week releases you can try each time.", time: "8–14 weeks", team: "3 engineers" },
  { id: "support", label: "Stop firefighting IT", scope: "A named team handles laptops, accounts and outages. You get one inbox and a reply within the hour.", time: "Starts in 1 week", team: "Shared team" },
];

export default function Picker() {
  const [active, setActive] = useState(needs[0]);
  return (
    <div className="picker" aria-label="Find the right service">
      <p className="picker-q">What do you need most right now?</p>
      <div className="picker-opts" role="tablist">
        {needs.map((n) => (
          <button key={n.id} role="tab" aria-selected={active.id === n.id}
            className={active.id === n.id ? "opt on" : "opt"} onClick={() => setActive(n)}>
            {n.label}
          </button>
        ))}
      </div>
      <div className="picker-out" key={active.id} role="tabpanel">
        <p>{active.scope}</p>
        <dl>
          <div><dt>Typical timeline</dt><dd>{active.time}</dd></div>
          <div><dt>Team</dt><dd>{active.team}</dd></div>
        </dl>
        <a className="btn" href="#contact">Talk to us about this</a>
      </div>
    </div>
  );
}
