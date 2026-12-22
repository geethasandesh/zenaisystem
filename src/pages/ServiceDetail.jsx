import { Link, useParams } from "react-router-dom";
import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import { services } from "../data";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="container-page py-40">
        <h1 className="display text-4xl">Service not found</h1>
        <Link to="/services" className="btn btn-primary mt-6">
          Back to services
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageHero
        image={service.image}
        alt={service.imageAlt}
        eyebrow={service.title}
        title={service.headline}
        text={service.summary}
      />

      <section className="bg-slate-50 py-20">
        <div className="container-page">
          <p className="eyebrow">Capabilities</p>
          <h2 className="display mt-3 text-3xl md:text-4xl">What this practice delivers</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {service.offerings.map((offering) => (
              <article key={offering.title} className="card p-6">
                <h3 className="text-xl font-semibold">{offering.title}</h3>
                <p className="mt-2 text-slate-600">{offering.text}</p>
                <ul className="mt-4 grid gap-1 text-sm text-slate-700">
                  {offering.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
