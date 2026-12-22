import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { brand, navLinks, services } from "../data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white shadow-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link to="/" className="font-[Poppins] text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
          {brand.name}
        </Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.to} className="group relative">
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link inline-flex items-center gap-2 px-3 py-2 text-sm text-slate-700 ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <span className="nav-dot" />
                  <span className="label font-medium">{link.label}</span>
                  <span className="text-xs">▾</span>
                </NavLink>
                <div className="invisible absolute left-0 top-full min-w-52 rounded-2xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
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
                className={({ isActive }) =>
                  `nav-link inline-flex items-center gap-2 px-3 py-2 text-sm text-slate-700 ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <span className="nav-dot" />
                <span className="label font-medium">{link.label}</span>
              </NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn btn-primary hidden sm:inline-flex">
            Get Started
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-800 xl:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 xl:hidden">
          <div className="container-page flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="rounded-xl px-6 py-2 text-sm text-slate-500"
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
