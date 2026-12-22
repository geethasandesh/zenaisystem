import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { pageImages } from "../data";

export default function Clients() {
  return (
    <>
      <PageHero
        image={pageImages.clients.src}
        alt={pageImages.clients.alt}
        eyebrow="Clients"
        title="Work shaped with the teams who"
        accent="own the outcome"
        text="Engagements are co-created. We share playbooks, embed with your teams, and leave systems you can run."
      />

      <section className="py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <ParallaxMedia
            src={pageImages.careers.src}
            alt={pageImages.careers.alt}
            className="h-[420px] rounded-[28px]"
          />
          <div className="grid gap-5">
            {[
              ["Shared ownership", "Scope, decisions, and delivery stay visible to the people accountable for the result."],
              ["Embedded teams", "Strategists, designers, and engineers work with your staff instead of handing off a report."],
              ["Lasting capability", "Playbooks, training, and operating rhythms stay with your organization after launch."],
            ].map(([title, text], index) => (
              <Reveal key={title} delay={index + 1} className="card p-6">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p className="mt-3 text-[#666]">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Want to discuss a" accent="client engagement?" />
    </>
  );
}
