import { Link } from "react-router-dom";
import NetworkHero from "../components/NetworkHero";
import Starfield from "../components/Starfield";
import CTA from "../components/CTA";
import { brand, industries, pageImages, services } from "../data";

const pillars = [
  {
    title: "Strategy x Delivery",
    text: "Integrated pods bring strategists, designers, engineers, and change partners to every engagement.",
  },
  {
    title: "Responsible Intelligence",
    text: "Guardrails, data governance, and explainability baked into every AI solution.",
  },
  {
    title: "Adaptive Operations",
    text: "Telemetry, automation, and playbooks keep programs evolving after launch.",
  },
];

const offerings = [
  { title: "Customer Blueprinting", text: "Research, journey orchestration, and service blueprinting to unlock new value." },
  { title: "AI Copilot Studio", text: "Rapid ideation, guardrail design, and deployment of trustworthy copilots." },
  { title: "Modern Platform Fabric", text: "Composable architectures and automation that connect legacy and cloud." },
  { title: "Intelligent Operations", text: "Telemetry-driven ops, FinOps, and continuous improvement programs." },
];

const phases = [
  { n: "01", title: "Discover", text: "Immersion, value modeling, and rapid concept validation." },
  { n: "02", title: "Design", text: "Journeys, architectures, and AI guardrails with measurable hypotheses." },
  { n: "03", title: "Build", text: "Multidisciplinary pods ship increments with QA and telemetry." },
  { n: "04", title: "Scale", text: "Launch kits, academies, and managed evolution for adoption." },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#020617] text-white">
        <img
          src={pageImages.home.src}
          alt={pageImages.home.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.86),rgba(2,6,23,0.48))]" />
        <NetworkHero />
        <div className="container-page relative z-10 pt-24">
          <p className="eyebrow text-blue-300">{brand.name}</p>
          <h1 className="display fade-up mt-4 max-w-4xl text-4xl text-white md:text-6xl">
            Operating models, products, and platforms built for constant reinvention.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Vision-led consulting with product delivery. Teams co-create with yours and transfer playbooks so
            you keep scaling after launch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-primary">
              Start a project
            </Link>
            <Link to="/services" className="btn btn-ghost">
              Explore services
            </Link>
          </div>
          <p className="mt-16 text-center text-xs tracking-[0.4em] text-white/70">SCROLL ↓</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="media-frame h-[420px]">
            <img src={pageImages.studio.src} alt={pageImages.studio.alt} />
          </div>
          <div>
            <p className="eyebrow">Why teams choose {brand.name}</p>
            <h2 className="display mt-4 text-3xl md:text-5xl">
              Consulting that ships, and products that keep learning.
            </h2>
            <p className="mt-5 text-slate-600">
              Strategy, design, and engineering work in one team so programs move from idea to production
              without handoffs.
            </p>
            <div className="mt-8 grid gap-4">
              {pillars.map((pillar) => (
                <div key={pillar.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="starfield relative overflow-hidden py-20 text-white">
        <Starfield density={70} />
        <div className="container-page relative">
          <p className="eyebrow text-blue-300">Our Services</p>
          <h2 className="display mt-3 text-3xl md:text-4xl">Offerings that plug into your roadmap</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img src={service.image} alt={service.imageAlt} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{service.summary}</p>
                  <Link to={`/services/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-blue-300">
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid-wash bg-slate-50 py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Solution patterns</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">Select exactly what you need</h2>
            <p className="mt-3 text-slate-600">
              Strategy sprints, platform pods, AI accelerators, or managed evolution. Every capability is composable.
            </p>
            <div className="mt-8 grid gap-4">
              {offerings.map((item) => (
                <div key={item.title} className="card p-5">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="media-frame h-[520px]">
            <img src={pageImages.products.src} alt={pageImages.products.alt} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <p className="eyebrow">Domain depth</p>
          <h2 className="display mt-3 text-3xl md:text-4xl">Industries we support</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Programs are tailored with industry context, controls, and delivery practices.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.slice(0, 12).map((industry) => (
              <Link key={industry.title} to="/industries" className="group overflow-hidden rounded-2xl">
                <div className="relative h-44">
                  <img
                    src={industry.image}
                    alt={industry.imageAlt}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071536]/85 to-transparent" />
                  <p className="absolute inset-x-4 bottom-4 text-sm font-semibold text-white">{industry.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="media-frame h-[380px]">
            <img src={pageImages.developer.src} alt={pageImages.developer.alt} />
          </div>
          <div>
            <p className="eyebrow">Delivery rhythm</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">Velocity without sacrificing rigor</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {phases.map((phase) => (
                <div key={phase.n} className="card p-5">
                  <p className="text-sm font-bold text-blue-600">Phase {phase.n}</p>
                  <h3 className="mt-2 text-lg font-semibold">{phase.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{phase.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
