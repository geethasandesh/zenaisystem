import { Link, useParams } from "react-router-dom";
import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { services } from "../data";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="container-page py-40 text-center">
        <h1 className="display text-4xl">Service not found</h1>
        <Link to="/services" className="btn btn-dark mt-6">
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

      <section className="py-16">
        <div className="container-page">
          <Reveal className="text-center">
            <span className="pill">Capabilities</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              What this practice <span className="serif">delivers</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {service.offerings.map((offering, index) => (
              <Reveal key={offering.title} delay={(index % 2) + 1} className="card p-6">
                <h3 className="text-xl font-semibold">{offering.title}</h3>
                <p className="mt-2 text-[#666]">{offering.text}</p>
                <ul className="mt-4 grid gap-1 text-sm text-[#444]">
                  {offering.items.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
