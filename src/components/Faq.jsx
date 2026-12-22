import { useState } from "react";

export default function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="faq-item">
            <button type="button" onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded}>
              <span>{item.q}</span>
              <span>{expanded ? "–" : "+"}</span>
            </button>
            {expanded ? <p className="px-5 pb-5 text-[15px] leading-relaxed text-[#666]">{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
