import { useEffect, useRef } from "react";

export default function ParallaxMedia({ src, alt, className = "", speed = 0.18 }) {
  const frameRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let raf = 0;
    const update = () => {
      const rect = frame.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * speed * 180;
      image.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed]);

  return (
    <div ref={frameRef} className={`parallax-media ${className}`.trim()}>
      <img ref={imageRef} src={src} alt={alt} />
    </div>
  );
}
