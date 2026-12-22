import CTA from "../components/CTA";
import PageHero from "../components/PageHero";
import ParallaxMedia from "../components/ParallaxMedia";
import Reveal from "../components/Reveal";
import { pageImages } from "../data";

export default function Products() {
  return (
    <>
      <PageHero
        image={pageImages.products.src}
        alt={pageImages.products.alt}
        eyebrow="Products"
        title="Product details are shared"
        accent="on request"
        text="This site does not list product inventory yet. Contact us if you want to talk through a product or accelerator for your program."
      />

      <section className="py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="pill">Platforms and accelerators</span>
            <h2 className="display mt-5 text-4xl md:text-5xl">
              Talk through the product that <span className="serif">fits the program</span>
            </h2>
            <p className="mt-4 text-[#666]">
              Share the workflow, data, and operating constraints. We will walk through the product or
              accelerator that matches that brief.
            </p>
          </Reveal>
          <ParallaxMedia
            src={pageImages.studio.src}
            alt={pageImages.studio.alt}
            className="h-[380px] rounded-[28px]"
          />
        </div>
      </section>
      <CTA title="Ask about a product" accent="or accelerator." />
    </>
  );
}
