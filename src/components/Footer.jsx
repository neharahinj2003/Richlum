import { Link } from "react-router-dom";
import { InstagramIcon, FacebookIcon, LinkedinIcon, WhatsAppIcon } from "./SocialIcons";
import { brands } from "../data/brands";

const social = [
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: WhatsAppIcon, href: "#", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-xl py-16 grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr_1.1fr] gap-12">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-9 h-9 rounded-seal border border-ivory/25 flex items-center justify-center font-display text-lg">
              R
            </span>
            <span className="font-display text-xl">Richlum</span>
          </div>
          <p className="text-ivory/55 text-sm leading-relaxed max-w-xs">
            The Brands behind Mastiyaari, Servora and Freshilla — three distinct
            brands, one shared standard of craft.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {social.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-seal border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ink hover:bg-gradient-to-br hover:from-brass-light hover:to-brass hover:border-brass transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow text-ivory/40 mb-4">Brands</p>
          <ul className="space-y-2.5">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link to={`/brands#${b.slug}`} className="text-sm text-ivory/70 hover:text-brass-light transition-colors">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-ivory/40 mb-4">Company</p>
          <ul className="space-y-2.5">
            {[
              { to: "/about", label: "About Us" },
              { to: "/products", label: "Products" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-ivory/70 hover:text-brass-light transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-ivory/40 mb-4">Get in touch</p>
          <ul className="space-y-2.5 text-sm text-ivory/70">
            <li>Pune, Maharashtra, India</li>
            <li>richlum.foods@gmail.com</li>
            <li>+91 93596 59193</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-xl py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory/40">
          <span>© {new Date().getFullYear()} Richlum. All rights reserved.</span>
          <span className="font-mono tracking-widest2 uppercase">Mastiyaari · Servora · Freshilla</span>
        </div>
      </div>
    </footer>
  );
}
