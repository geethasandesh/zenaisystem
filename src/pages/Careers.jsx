import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { pageImages } from "../data";

export default function Careers() {
  return (
    <>
      <PageHero
        image={pageImages.careers.src}
        alt={pageImages.careers.alt}
        eyebrow="Careers"
        title="Work with a team that ships AI people can trust."
        text="Designers, engineers, data scientists, and researchers build products end to end."
      />

      <section className="py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="media-frame h-[380px]">
            <img src={pageImages.code.src} alt={pageImages.code.alt} />
          </div>
          <div className="card p-8">
            <h2 className="text-2xl font-semibold">Open roles</h2>
            <p className="mt-3 text-slate-600">
              There are no published openings on this site right now. If you want to be considered, send a note
              through the contact form.
            </p>
            <Link to="/contact" className="btn btn-primary mt-6">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
