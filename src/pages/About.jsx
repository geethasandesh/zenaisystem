import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { brand, pageImages } from "../data";

const principles = [
  ["Integrity in Action", "Clear scope, inclusive decisions, and accountable delivery."],
  ["Invent Boldly", "Prototype early, test quickly, and shape playbooks from data and empathy."],
  ["Elevate People", "Mentorship and shared ownership for mixed teams."],
  ["Outcomes over Output", "Impact, adoption, and readiness matter more than code shipped."],
  ["Sustainable Delivery", "Responsible AI guardrails and architectures that last."],
  ["Partnership Mindset", "We co-create with clients and blend expertise with their domain depth."],
];

export default function About() {
  return (
    <>
      <PageHero
        image={pageImages.about.src}
        alt={pageImages.about.alt}
        eyebrow="About"
        title="About"
        accent={brand.name}
        text="We help enterprises design operating models, products, and platforms that can keep changing after launch."
      />

      <section className="py-10">
        <div className="container-page photo-strip">
          <ParallaxMedia src={pageImages.studio.src} alt={pageImages.studio.alt} speed={0.14} />
          <ParallaxMedia src={pageImages.code.src} alt={pageImages.code.alt} speed={0.2} />
          <ParallaxMedia src={pageImages.developer.src} alt={pageImages.developer.alt} speed={0.16} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="pill">Why we exist</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Purpose that <span className="serif">inspires action</span>
            </h2>
            <p className="mt-4 text-[#666]">
              Beyond software, we build operating models where teams, systems, and data work in sync.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                ["Mission", "Engineer trustworthy AI and digital ecosystems that support better decisions."],
                ["Vision", "Be a partner enterprises can rely on through each wave of technological change."],
                ["Promise", "Design experiences people can use, platforms teams can scale, and practices teams can keep."],
              ].map(([title, text]) => (
                <div key={title} className="card p-5">
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-[#666]">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={1}>
            <ParallaxMedia src={pageImages.code.src} alt={pageImages.code.alt} className="h-[520px] rounded-[28px]" />
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <span className="pill">Core values</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Principles that guide <span className="serif">every engagement</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map(([title, text], index) => (
              <Reveal key={title} delay={(index % 3) + 1} className="card p-6">
                <p className="text-sm font-bold text-[var(--orange)]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[#666]">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
