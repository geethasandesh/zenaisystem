import { useEffect, useRef } from "react";

const chips = [
  { label: "AI", top: "2%", left: "46%" },
  { label: "Cloud", top: "16%", left: "92%" },
  { label: "Data", top: "76%", left: "90%" },
  { label: "UX", top: "82%", left: "4%" },
  { label: "Ops", top: "18%", left: "-1%" },
];

export default function Orbit() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let raf = 0;
    const update = () => {
      node.style.transform = `rotate(${window.scrollY * 0.08}deg)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="orbit" aria-hidden="true">
      <div className="orbit-ring" />
      {chips.map((chip) => (
        <span key={chip.label} className="orbit-chip" style={{ top: chip.top, left: chip.left }}>
          {chip.label}
        </span>
      ))}
    </div>
  );
}
