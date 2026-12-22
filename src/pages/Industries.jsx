import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { industries, pageImages } from "../data";

export default function Industries() {
  return (
    <>
      <PageHero
        image={pageImages.industries.src}
        alt={pageImages.industries.alt}
        eyebrow="Industries"
        title="Industry programs shaped around"
        accent="real constraints"
        text="Each engagement starts from the operating context, controls, and outcomes that matter in that industry."
      />

      <section className="py-16">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={(index % 2) + 1}>
              <article className="card overflow-hidden">
                <ParallaxMedia src={industry.image} alt={industry.imageAlt} className="h-52" />
                <div className="p-6">
                  <p className="text-sm font-bold text-[var(--orange)]">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 text-2xl font-semibold">{industry.title}</h2>
                  <p className="mt-3 text-[#666]">{industry.text}</p>
                  <ul className="mt-4 grid gap-1 text-sm text-[#444]">
                    {industry.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA title="Tell us which industry" accent="you operate in." />
    </>
  );
}
