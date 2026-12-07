import { Network, Router, Monitor, ShieldCheck } from "lucide-react";

// A conceptual illustration, not a representation of the owner's project topology.
export function Topology({ compact = false }: { compact?: boolean }) {
  return <div className={`topology ${compact ? "topology-compact" : ""}`} role="img" aria-label="Conceptual network illustration: a core router connects switches and endpoints, not the actual project topology">
    <svg className="topology-lines" viewBox="0 0 600 300" aria-hidden="true">
      <path d="M300 72V122H130V174M300 122H470V174M130 205V241H75V263M130 241H190V263M470 205V241H410V263M470 241H525V263" />
      <path className="signal-path" d="M300 72V122H470V174" />
    </svg>
    <div className="topology-node topology-core"><Router size={27} /><span>CORE</span></div>
    <div className="topology-node topology-switch-left"><Network size={23} /><span>SWITCH</span></div>
    <div className="topology-node topology-switch-right"><ShieldCheck size={23} /><span>SECURITY</span></div>
    {["a", "b", "c", "d"].map((id) => <div key={id} className={`topology-endpoint endpoint-${id}`}><Monitor size={18} /></div>)}
    <span className="topology-caption">CONCEPTUAL NETWORK · NOT PROJECT TOPOLOGY</span>
  </div>;
}
