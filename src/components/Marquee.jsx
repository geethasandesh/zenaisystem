export default function Marquee({ children, reverse = false, className = "" }) {
  return (
    <div className={`marquee ${className}`.trim()}>
      <div className={`marquee-track ${reverse ? "reverse" : ""}`.trim()}>
        {children}
        {children}
      </div>
    </div>
  );
}
