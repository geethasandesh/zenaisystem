import ParallaxMedia from "./ParallaxMedia";
import Reveal from "./Reveal";

export default function PageHero({ image, alt, eyebrow, title, accent, text, children }) {
  return (
    <section className="page-hero">
      <div className="container-page">
        <Reveal>
          {eyebrow ? <span className="pill">{eyebrow}</span> : null}
          <h1 className="display mx-auto mt-6 max-w-4xl text-5xl md:text-7xl">
            {title} {accent ? <span className="serif">{accent}</span> : null}
          </h1>
          {text ? <p className="mx-auto mt-5 max-w-2xl text-lg text-[#666]">{text}</p> : null}
          {children}
        </Reveal>
      </div>
      {image ? (
        <div className="hero-media mt-10">
          <ParallaxMedia src={image} alt={alt} className="h-full" speed={0.22} />
        </div>
      ) : null}
    </section>
  );
}
