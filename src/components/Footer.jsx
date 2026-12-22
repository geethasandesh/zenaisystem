import { Link } from "react-router-dom";
import { brand, industries, services } from "../data";

export default function Footer() {
  return (
    <footer className="bg-[#071536] text-slate-300">
      <div className="container-page grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-[Poppins] text-xl font-bold text-white">{brand.name}</p>
          <p className="mt-4 text-sm leading-relaxed">
            A technology partner that helps enterprises design, integrate, and scale digital products,
            platforms, and operating models.
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">Explore</h4>
          <div className="grid gap-2 text-sm">
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/clients">Clients</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white">Services</h4>
          <div className="grid gap-2 text-sm">
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </Link>
            ))}
          </div>
          <h4 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-white">Industries</h4>
          <div className="grid gap-2 text-sm">
            {industries.slice(0, 6).map((industry) => (
              <Link key={industry.title} to="/industries">
                {industry.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-400">
        © 2026 {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
