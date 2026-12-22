import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { pageImages, services } from "../data";

const models = [
  ["Advisory Sprints", "Short intensives to align leadership, quantify value, and prioritize a roadmap."],
  ["Integrated Pods", "Cross-functional squads embedded with your teams to deliver products, copilots, or platforms."],
  ["Managed Programs", "Longer-term run and optimize partnerships with transparent KPIs and governance."],
];

const phases = [
  ["Discover & Frame", "Research, immersion, and value modeling.", ["Executive playback", "Opportunity map", "Outcome hypotheses"]],
  ["Design & Validate", "Blueprints, spikes, and pilots that prove feasibility.", ["Experience maps", "Pilot dashboards", "Reference patterns"]],
  ["Build & Launch", "Design and engineering pods ship increments with adoption plans.", ["Increment playbacks", "Runbooks", "Launch kits"]],
  ["Scale & Optimize", "Measure impact, automate operations, and embed client teams.", ["Impact scorecards", "Automation backlog", "Capability roadmap"]],
];

export default function Services() {
  return (
    <>
      <PageHero
        image={pageImages.services.src}
        alt={pageImages.services.alt}
        eyebrow="Our Services"
        title="AI services built to land"
        accent="in production."
        text="Product, design, data, and engineering work together with observability, guardrails, and accelerators."
      >
        <div className="mt-8 flex flex-col items-center gap-3">
          {[
            "Product + data + engineering in one pod",
            "Launch, observe, and iterate — no handoffs",
            "Safety, privacy, and compliance baked in",
          ].map((item) => (
            <div key={item} className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-[#555]">
              <span className="h-2 w-2 rounded-full bg-[var(--orange)]" />
              {item}
            </div>
          ))}
        </div>
      </PageHero>

      <section className="py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <span className="pill">Consulting · Staffing · Training · IT Solutions</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Depth across every <span className="serif">service line</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8">
            {services.map((service, index) => (
              <Reveal key={service.slug}>
                <article className="card overflow-hidden lg:grid lg:grid-cols-2">
                  <ParallaxMedia
                    src={service.image}
                    alt={service.imageAlt}
                    className={`h-64 lg:h-full ${index % 2 === 1 ? "lg:order-2" : ""}`}
                  />
                  <div className="p-8">
                    <p className="text-sm font-semibold text-[var(--orange)]">{service.title}</p>
                    <h3 className="display mt-2 text-3xl">{service.headline}</h3>
                    <p className="mt-3 text-[#666]">{service.summary}</p>
                    <ul className="mt-4 grid gap-2 text-sm text-[#444]">
                      {service.points.map((point) => (
                        <li key={point}>• {point}</li>
                      ))}
                    </ul>
                    <Link to={`/services/${service.slug}`} className="btn btn-dark mt-6">
                      Explore {service.title} <span className="arrow">↗</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <span className="pill">Engagement models</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Choose the partnership that <span className="serif">fits your pace</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {models.map(([title, text], index) => (
              <Reveal key={title} delay={index + 1} className="card p-6">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-[#666]">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <ParallaxMedia
            src={pageImages.developer.src}
            alt={pageImages.developer.alt}
            className="h-[420px] rounded-[28px]"
          />
          <div>
            <Reveal>
              <span className="pill">How we work</span>
              <h2 className="display mt-5 text-4xl">A delivery rhythm with measurable checkpoints</h2>
            </Reveal>
            <div className="mt-8 grid gap-4">
              {phases.map(([title, text, items], index) => (
                <Reveal key={title} delay={(index % 3) + 1} className="card p-5">
                  <p className="text-sm font-bold text-[var(--orange)]">Phase {index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-[#666]">{text}</p>
                  <ul className="mt-3 grid gap-1 text-sm text-[#444]">
                    {items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTA title="Tell us which" accent="service line you need." />
    </>
  );
}
