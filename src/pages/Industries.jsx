import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import { industries, pageImages } from "../data";

export default function Industries() {
  return (
    <>
      <PageHero
        image={pageImages.industries.src}
        alt={pageImages.industries.alt}
        eyebrow="Industries"
        title="Industry programs shaped around real constraints"
        text="Each engagement starts from the operating context, controls, and outcomes that matter in that industry."
      />

      <section className="bg-slate-50 py-20">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {industries.map((industry, index) => (
            <article key={industry.title} className="card overflow-hidden">
              <img src={industry.image} alt={industry.imageAlt} className="h-52 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm font-bold text-blue-600">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-2xl font-semibold">{industry.title}</h2>
                <p className="mt-3 text-slate-600">{industry.text}</p>
                <ul className="mt-4 grid gap-1 text-sm text-slate-700">
                  {industry.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CTA title="Tell us which industry you operate in." />
    </>
  );
}
