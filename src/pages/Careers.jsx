import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { pageImages } from "../data";

export default function Careers() {
  return (
    <>
      <PageHero
        image={pageImages.careers.src}
        alt={pageImages.careers.alt}
        eyebrow="Careers"
        title="Work with a team that ships AI"
        accent="people can trust."
        text="Designers, engineers, data scientists, and researchers build products end to end."
      />

      <section className="py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <ParallaxMedia src={pageImages.code.src} alt={pageImages.code.alt} className="h-[380px] rounded-[28px]" />
          <Reveal className="card p-8">
            <h2 className="display text-3xl">Open roles</h2>
            <p className="mt-3 text-[#666]">
              There are no published openings on this site right now. If you want to be considered, send a note
              through the contact form.
            </p>
            <Link to="/contact" className="btn btn-dark mt-6">
              Contact us <span className="arrow">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
