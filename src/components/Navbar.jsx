import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { ChevronDown } from "lucide-react";
import logo from "../assets/logo.png";
import { brands } from "../data/brands";

const servoraCategories = brands.find((b) => b.slug === "servora")?.categories.map((c) => c.name) ?? [];
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/brands", label: "Brands" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileBrands, setMobileBrands] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(16,24,32,0.08)] py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container-xl flex items-center justify-between">
        <Link to="/" className="flex items-center group">
          <img src={logo} alt="Richlum Food Products" className="h-12 md:h-14 w-auto object-contain" />
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) =>
            l.to === "/brands" ? (
              <div key={l.to} className="relative group">
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                `text-sm tracking-wide transition-colors duration-300 relative py-1 ${
                  isActive ? "text-ink" : "text-ink-400 hover:text-ink"
                } after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-brass after:transition-all after:duration-300 ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
                  }
                >
                  <span className="inline-flex items-center gap-1">
                    {l.label}
                    <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180" />
                  </span>
                </NavLink>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible transition-all duration-300">
                  <ul className="min-w-[220px] rounded-xl bg-ivory border border-ink/10 shadow-soft py-2">
                    {brands.map((b) => (
                      <li key={b.slug} className={b.slug === "servora" ? "relative group/sub" : ""}>
                        <Link
                          to={`/brands#${b.slug}`}
                          className="flex items-center justify-between gap-6 px-5 py-2.5 text-sm text-ink-400 hover:text-ink hover:bg-ink/5 transition-colors"
                        >
                          {b.name}
                          {b.slug === "servora" && <ChevronRight className="w-3.5 h-3.5" />}
                        </Link>
                        {b.slug === "servora" && (
                          <ul className="absolute left-full top-0 ml-1 min-w-[240px] rounded-xl bg-ivory border border-ink/10 shadow-soft py-2 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-200">
                            {servoraCategories.map((c) => (
                              <li key={c}>
                                <Link
                                  to={`/products?brand=servora#${slugify(c)}`}
                                  className="block px-5 py-2.5 text-xs font-mono uppercase tracking-wide text-ink-400 hover:text-ink hover:bg-ink/5 transition-colors"
                                >
                                  {c}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                `text-sm tracking-wide transition-colors duration-300 relative py-1 ${
                  isActive ? "text-ink" : "text-ink-400 hover:text-ink"
                } after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-brass after:transition-all after:duration-300 ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
                }
              >
                {l.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden md:block">
          <Link to="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>

        <button
          className="md:hidden w-10 h-10 flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-ivory border-t border-ink/10"
          >
            <div className="container-xl py-6 flex flex-col gap-5">
              {links.map((l) =>
                l.to === "/brands" ? (
                  <div key={l.to} className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <NavLink to={l.to} className={({ isActive }) => `text-lg font-display ${isActive ? "text-brass-dark" : "text-ink"}`}>
                        {l.label}
                      </NavLink>
                      <button onClick={() => setMobileBrands((v) => !v)} aria-label="Toggle brands list" className="w-9 h-9 flex items-center justify-center">
                        <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${mobileBrands ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    {mobileBrands && (
                      <ul className="flex flex-col gap-3 pl-4 border-l border-ink/10">
                        {brands.map((b) => (
                          <li key={b.slug}>
                            <Link to={`/brands#${b.slug}`} className="text-base text-ink-400">{b.name}</Link>
                            {b.slug === "servora" && (
                              <ul className="mt-2 flex flex-col gap-2 pl-4">
                                {servoraCategories.map((c) => (
                                  <li key={c}>
                                    <Link to={`/products?brand=servora#${slugify(c)}`} className="text-[11px] font-mono uppercase tracking-wide text-ink-400">
                                      {c}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    className={({ isActive }) => `text-lg font-display ${isActive ? "text-brass-dark" : "text-ink"}`}
                  >
                    {l.label}
                  </NavLink>
                )
              )}
              <Link to="/contact" className="btn btn-primary w-full mt-2">
                Contact Us
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
