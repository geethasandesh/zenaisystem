import { Link } from "react-router-dom";

export default function CTA({
  title = "Ready to talk through your next program?",
  text = "Share the outcome you need. We will respond with a practical next step.",
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-blue-50 py-20">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow">Partner with us</p>
          <h2 className="display mt-3 text-3xl text-slate-900 md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-slate-600">{text}</p>
        </div>
        <div className="card p-8">
          <h3 className="text-xl font-semibold">Start a conversation</h3>
          <p className="mt-2 text-sm text-slate-600">Send a brief and we will reply with next steps.</p>
          <Link to="/contact" className="btn btn-primary mt-6">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
