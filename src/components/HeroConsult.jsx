import { useState } from "react";

const tiles = [
  {
    id: "strategy",
    label: "01",
    title: "Strategy",
    text: "Roadmaps, value models, and operating design.",
  },
  {
    id: "ai",
    label: "02",
    title: "AI systems",
    text: "Copilots, guardrails, and trusted data flows.",
  },
  {
    id: "platforms",
    label: "03",
    title: "Platforms",
    text: "Cloud layers, APIs, and modern architecture.",
  },
  {
    id: "delivery",
    label: "04",
    title: "Delivery",
    text: "Pods that ship, observe, and hand over playbooks.",
  },
];

function StrategyArt() {
  return (
    <svg viewBox="0 0 220 120" className="consult-art" aria-hidden="true">
      <path className="consult-path" d="M18 92 C58 92, 62 28, 110 28 S162 92, 202 92" />
      <circle className="consult-node n1" cx="18" cy="92" r="7" />
      <circle className="consult-node n2" cx="110" cy="28" r="7" />
      <circle className="consult-node n3" cx="202" cy="92" r="7" />
      <rect className="consult-bar b1" x="28" y="78" width="46" height="8" rx="4" />
      <rect className="consult-bar b2" x="86" y="52" width="58" height="8" rx="4" />
      <rect className="consult-bar b3" x="148" y="78" width="42" height="8" rx="4" />
    </svg>
  );
}

function AiArt() {
  return (
    <svg viewBox="0 0 220 120" className="consult-art" aria-hidden="true">
      <line className="consult-link l1" x1="40" y1="60" x2="110" y2="28" />
      <line className="consult-link l2" x1="40" y1="60" x2="110" y2="92" />
      <line className="consult-link l3" x1="110" y1="28" x2="180" y2="60" />
      <line className="consult-link l4" x1="110" y1="92" x2="180" y2="60" />
      <line className="consult-link l5" x1="110" y1="28" x2="110" y2="92" />
      <circle className="consult-node n1" cx="40" cy="60" r="10" />
      <circle className="consult-node n2" cx="110" cy="28" r="10" />
      <circle className="consult-node n3" cx="110" cy="92" r="10" />
      <circle className="consult-node n4" cx="180" cy="60" r="10" />
    </svg>
  );
}

function PlatformArt() {
  return (
    <svg viewBox="0 0 220 120" className="consult-art" aria-hidden="true">
      <rect className="consult-layer layer-1" x="38" y="22" width="144" height="22" rx="8" />
      <rect className="consult-layer layer-2" x="50" y="50" width="120" height="22" rx="8" />
      <rect className="consult-layer layer-3" x="62" y="78" width="96" height="22" rx="8" />
    </svg>
  );
}

function DeliveryArt() {
  return (
    <svg viewBox="0 0 220 120" className="consult-art" aria-hidden="true">
      <line className="consult-track" x1="28" y1="60" x2="192" y2="60" />
      <circle className="consult-node n1" cx="40" cy="60" r="9" />
      <circle className="consult-node n2" cx="90" cy="60" r="9" />
      <circle className="consult-node n3" cx="140" cy="60" r="9" />
      <circle className="consult-node n4" cx="190" cy="60" r="9" />
      <rect className="consult-pulse" x="28" y="54" width="18" height="12" rx="6" />
    </svg>
  );
}

const art = {
  strategy: StrategyArt,
  ai: AiArt,
  platforms: PlatformArt,
  delivery: DeliveryArt,
};

export default function HeroConsult() {
  const [active, setActive] = useState("strategy");

  return (
    <div className="hero-consult" onMouseLeave={() => setActive("strategy")}>
      <div className="hero-consult-head">
        <span className="pill">Engagement canvas</span>
        <p>Hover a practice to see how consulting and technology move together.</p>
      </div>
      <div className="hero-consult-grid">
        {tiles.map((tile) => {
          const Art = art[tile.id];
          const selected = active === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              className={`consult-tile ${selected ? "is-active" : ""}`}
              onMouseEnter={() => setActive(tile.id)}
              onFocus={() => setActive(tile.id)}
              onClick={() => setActive(tile.id)}
              aria-pressed={selected}
            >
              <span className="consult-label">{tile.label}</span>
              <Art />
              <strong>{tile.title}</strong>
              <span>{tile.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
