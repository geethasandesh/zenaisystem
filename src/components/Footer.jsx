import { Link } from "react-router-dom";
import { brand, industries, services } from "../data";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] pb-8">
      <div className="container-page footer-card px-6 py-10 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="brand-mark">{brand.name}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#666]">
              A technology partner that helps enterprises design, integrate, and scale digital products,
              platforms, and operating models.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold">Company</h4>
            <div className="grid gap-2 text-sm text-[#555]">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/clients">Clients</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold">Services</h4>
            <div className="grid gap-2 text-sm text-[#555]">
              {services.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`}>
                  {service.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold">Industries</h4>
            <div className="grid gap-2 text-sm text-[#555]">
              {industries.slice(0, 6).map((industry) => (
                <Link key={industry.title} to="/industries">
                  {industry.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-black/8 pt-5 text-sm text-[#777]">
          © 2026 {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
