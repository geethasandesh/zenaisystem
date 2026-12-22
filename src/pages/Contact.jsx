import { useState } from "react";
import PageHero from "../components/PageHero";
import { pageImages } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        image={pageImages.contact.src}
        alt={pageImages.contact.alt}
        eyebrow="Contact"
        title="Share your brief"
        text="Tell us what you need. We will respond with next steps."
      />

      <section className="py-16">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="media-frame h-[520px]">
            <img src={pageImages.developer.src} alt={pageImages.developer.alt} />
          </div>
          <form className="card grid gap-4 p-8" onSubmit={onSubmit}>
            <label className="grid gap-2 text-sm font-medium">
              Name
              <input required name="name" className="rounded-xl border border-slate-200 px-4 py-3" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Work email
              <input required type="email" name="email" className="rounded-xl border border-slate-200 px-4 py-3" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Company
              <input name="company" className="rounded-xl border border-slate-200 px-4 py-3" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              How can we help?
              <textarea required name="message" rows="5" className="rounded-xl border border-slate-200 px-4 py-3" />
            </label>
            <button type="submit" className="btn btn-primary w-fit">
              Send brief
            </button>
            {sent && <p className="text-sm font-medium text-emerald-600">Thanks — we will reply with next steps.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
