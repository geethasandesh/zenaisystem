import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import Faq from "../components/Faq";
import Marquee from "../components/Marquee";
import Orbit from "../components/Orbit";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { brand, faqs, industries, pageImages, services } from "../data";

const steps = [
  {
    n: "01",
    title: "Discover the outcome and constraints",
    text: "Immersion, value modeling, and a clear brief so the program starts from the operating context.",
    image: pageImages.about,
  },
  {
    n: "02",
    title: "Design, build, and ship with one team",
    text: "Strategists, designers, and engineers work in the same pod, with guardrails and telemetry from the start.",
    image: pageImages.code,
  },
  {
    n: "03",
    title: "Scale the practice after launch",
    text: "Playbooks, training, and managed evolution stay with your teams so the work keeps moving.",
    image: pageImages.developer,
  },
];

const pillars = [
  ["Strategy x Delivery", "Integrated pods bring strategists, designers, engineers, and change partners to every engagement."],
  ["Responsible Intelligence", "Guardrails, data governance, and explainability baked into every AI solution."],
  ["Adaptive Operations", "Telemetry, automation, and playbooks keep programs evolving after launch."],
];

export default function Home() {
  return (
    <>
      <section className="hero-stage">
        <Orbit />
        <div className="container-page relative z-10 text-center">
          <Reveal>
            <span className="pill">{brand.name}</span>
            <h1 className="display mx-auto mt-6 max-w-5xl text-5xl md:text-7xl lg:text-[84px]">
              Consulting that makes your
              <span className="mt-2 block">
                <span className="serif">platforms & products</span> scale
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-[#666]">
              Vision-led consulting with product delivery. Teams co-create with yours and transfer playbooks so
              you keep scaling after launch.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/contact" className="btn btn-dark">
                Start a project <span className="arrow">↗</span>
              </Link>
              <Link to="/services" className="btn btn-light">
                Explore services
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="hero-media">
          <ParallaxMedia src={pageImages.home.src} alt={pageImages.home.alt} className="h-full" speed={0.28} />
        </div>
      </section>

      <section className="py-10">
        <Marquee>
          {services.concat(industries.slice(0, 8)).map((item) => (
            <span
              key={item.title || item.slug}
              className="rounded-full border border-black/8 bg-white px-5 py-3 text-sm font-semibold text-[#444]"
            >
              {item.title}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="py-16">
        <div className="container-page">
          <div className="stack-grid">
            {steps.map((step, index) => (
              <Reveal key={step.n} delay={index + 1} className="stack-card">
                <span className="pill">{step.n}</span>
                <h2 className="display mt-5 text-3xl">{step.title}</h2>
                <p className="mt-4 text-[#666]">{step.text}</p>
                <ParallaxMedia
                  src={step.image.src}
                  alt={step.image.alt}
                  className="mt-6 h-56 rounded-[22px]"
                  speed={0.16 + index * 0.04}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page text-center">
          <Reveal>
            <span className="pill">Work</span>
            <h2 className="display mt-5 text-4xl md:text-6xl">
              Industry programs for <span className="serif">real constraints</span>
            </h2>
          </Reveal>
        </div>
        <div className="mt-10">
          <Marquee reverse>
            {industries.map((industry) => (
              <Link key={industry.title} to="/industries" className="work-card">
                <img src={industry.image} alt={industry.imageAlt} />
                <div className="caption">
                  <p className="font-semibold">{industry.title}</p>
                  <p className="mt-1 text-sm text-white/80">{industry.items[0]}</p>
                </div>
              </Link>
            ))}
          </Marquee>
        </div>
        <div className="mt-8 text-center">
          <Link to="/industries" className="btn btn-light">
            View industries
          </Link>
        </div>
      </section>

      <section className="py-10">
        <div className="container-page story-panel text-center">
          <Reveal>
            <span className="pill">Our short story</span>
            <h2 className="display mx-auto mt-6 max-w-4xl text-3xl md:text-5xl">
              We help enterprises turn operating models, products, and platforms into systems that can{" "}
              <span className="serif">keep changing</span> after launch.
            </h2>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <span className="pill">Services we offer</span>
            <h2 className="display mt-5 text-4xl md:text-6xl">
              Everything you need <span className="serif">to deliver</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) + 1}>
                <Link to={`/services/${service.slug}`} className="card service-tile">
                  <img src={service.image} alt={service.imageAlt} />
                  <div>
                    <h3 className="display text-3xl">{service.title}</h3>
                    <p className="mt-3 text-sm text-[#666]">{service.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container-page orange-band grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="display text-4xl text-white md:text-5xl">
              Build with a team that stays through launch.
            </h2>
            <Link to="/contact" className="btn btn-orange mt-8">
              Start a conversation <span className="arrow">↗</span>
            </Link>
          </Reveal>
          <div className="grid gap-3">
            {pillars.map(([title, text], index) => (
              <Reveal key={title} delay={index + 1} className="rounded-[20px] bg-white p-5 text-[#222]">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-[#666]">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="pill">Frequently asked question</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Everything you <span className="serif">need to know</span>
            </h2>
          </Reveal>
          <Reveal delay={1}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
