import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import { pageImages } from "../data";

export default function Products() {
  return (
    <>
      <PageHero
        image={pageImages.products.src}
        alt={pageImages.products.alt}
        eyebrow="Products"
        title="Product details are shared on request"
        text="This site does not list product inventory yet. Contact us if you want to talk through a product or accelerator for your program."
      />

      <section className="py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Platforms and accelerators</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">Talk through the product that fits the program</h2>
            <p className="mt-4 text-slate-600">
              Share the workflow, data, and operating constraints. We will walk through the product or
              accelerator that matches that brief.
            </p>
          </div>
          <div className="media-frame h-[380px]">
            <img src={pageImages.studio.src} alt={pageImages.studio.alt} />
          </div>
        </div>
      </section>
      <CTA title="Ask about a product or accelerator." />
    </>
  );
}
