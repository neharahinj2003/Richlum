import { Mail, MapPin, Phone } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import Reveal from "../components/Reveal";
import CTA from "../components/CTA";
import { InstagramIcon, FacebookIcon, LinkedinIcon, WhatsAppIcon } from "../components/SocialIcons";

const info = [
  { icon: MapPin, label: "Address", value: "Pune, Maharashtra, India" },
  { icon: Mail, label: "Email", value: "richlum.foods@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 93596 59193" },
];

const social = [
  { icon: InstagramIcon, label: "Instagram" },
  { icon: FacebookIcon, label: "Facebook" },
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: WhatsAppIcon, label: "WhatsApp" },
];

export default function Contact() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20">
        <div className="container-xl">
          <SectionTitle
            eyebrow="Contact"
            title="Let's Build the Future of Food Together"
            description="Whether you are looking to explore our brands, become a distributor, partner with us, discuss business opportunities, or know more about our products — we would be happy to hear from you."
          />
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14">
          <Reveal variant="left" className="flex flex-col gap-8">
            <div>
              <p className="font-display text-xl mb-1">Connect With Richlum Food Products</p>
            </div>
            <div className="flex flex-col gap-5 -mt-4">
              {info.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 rounded-card border border-ink/10 bg-white/70 p-5">
                  <span className="w-10 h-10 rounded-seal bg-ink/5 flex items-center justify-center shrink-0">
                    <Icon className="w-[18px] h-[18px] text-brass-dark" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest2 text-ink-400 mb-1">{label}</p>
                    <p className="text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs font-mono uppercase tracking-widest2 text-ink-400 mb-3">Follow along</p>
              <div className="flex items-center gap-3">
                {social.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-seal border border-ink/15 flex items-center justify-center text-ink-400 hover:text-ink hover:border-brass hover:bg-brass/10 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="right">
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <CTA
        eyebrow="Prefer to talk"
        title="We're happy to hop on a call"
        description="Share your details and preferred time, and someone from the Richlum team will reach out directly."
        primary={{ to: "/contact", label: "Send a Message" }}
        secondary={{ to: "/brands", label: "Explore Brands" }}
      />
    </>
  );
}
