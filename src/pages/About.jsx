import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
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
        title={`About ${brand.name}`}
        text="We help enterprises design operating models, products, and platforms that can keep changing after launch."
      />

      <section className="py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Why we exist</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">Purpose that inspires action</h2>
            <p className="mt-4 text-slate-600">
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
                  <p className="mt-2 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="media-frame h-[520px]">
            <img src={pageImages.code.src} alt={pageImages.code.alt} />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-page">
          <p className="eyebrow">Core values</p>
          <h2 className="display mt-3 text-3xl md:text-4xl">Principles that guide every engagement</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {principles.map(([title, text], index) => (
              <div key={title} className="card overflow-hidden">
                {index === 0 ? (
                  <img src={pageImages.studio.src} alt={pageImages.studio.alt} className="h-40 w-full object-cover" />
                ) : null}
                <div className="p-6">
                  <p className="text-sm font-bold text-blue-600">0{index + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
