import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { brand, navLinks, services } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-pill">
        <Link to="/" className="brand-mark">
          {brand.name}
        </Link>
        <nav className="hidden items-center xl:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.to} className="group relative">
                <NavLink to={link.to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                  {link.label}
                </NavLink>
                <div className="invisible absolute left-0 top-full min-w-52 rounded-2xl bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="block rounded-xl px-3 py-2 text-sm text-[#444] hover:bg-[#f5f4f1]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              >
                {link.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-dark hidden sm:inline-flex">
            Get Started <span className="arrow">↗</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 xl:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mx-auto mt-3 w-[min(1180px,100%)] rounded-[28px] bg-white p-4 shadow-lg xl:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="rounded-xl px-3 py-2 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="rounded-xl px-6 py-2 text-sm text-[#666]"
                onClick={() => setOpen(false)}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
