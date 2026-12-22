import { Link } from "react-router-dom";
import Reveal from "./Reveal";

export default function CTA({
  title = "Ready to talk through",
  accent = "your next program?",
  text = "Share the outcome you need. We will respond with a practical next step.",
}) {
  return (
    <section className="closing">
      <div className="container-page text-center">
        <Reveal>
          <h2 className="display text-4xl text-white md:text-6xl">
            {title} <span className="serif">{accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[#cfcfcf]">{text}</p>
          <Link to="/contact" className="btn btn-light mt-8">
            Contact us <span className="arrow">↗</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
