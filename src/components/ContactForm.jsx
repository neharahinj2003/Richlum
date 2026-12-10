import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const CONTACT_EMAIL = "richlum.foods@gmail.com";

const fields = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 00000 00000" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
];

export default function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Name: values.name,
          Email: values.email,
          Phone: values.phone,
          Subject: values.subject,
          Message: values.message,
          _subject: `New enquiry from Richlum website — ${values.subject}`,
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card border border-ink/10 bg-white/70 p-10 flex flex-col items-center text-center gap-4"
      >
        <CheckCircle2 className="w-10 h-10 text-brass" strokeWidth={1.4} />
        <h3 className="font-display text-2xl">Message sent</h3>
        <p className="text-ink-400 text-sm max-w-sm">
          Thanks for reaching out — the Richlum team will get back to you shortly.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setValues({ name: "", email: "", phone: "", subject: "", message: "" });
          }}
          className="btn btn-outline mt-2"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-card border border-ink/10 bg-white/70 p-6 md:p-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((f) => (
          <div key={f.name} className="flex flex-col gap-2">
            <label htmlFor={f.name} className="text-xs font-mono uppercase tracking-widest2 text-ink-400">
              {f.label}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              required
              placeholder={f.placeholder}
              value={values[f.name]}
              onChange={handleChange}
              className="rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-brass focus:ring-2 focus:ring-brass/15"
            />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest2 text-ink-400">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us what you're looking for…"
          value={values.message}
          onChange={handleChange}
          className="rounded-lg border border-ink/15 bg-white px-4 py-3 text-sm outline-none resize-none transition-all duration-300 focus:border-brass focus:ring-2 focus:ring-brass/15"
        />
      </div>
      {error && (
        <p className="text-xs text-red-500 -mt-2">
          Something went wrong sending your message. Please try again, or
          email us directly at richlum.foods@gmail.com.
        </p>
      )}
      <button type="submit" disabled={sending} className="btn btn-primary w-fit self-end mt-1 disabled:opacity-60">
        {sending ? "Sending…" : "Send Message"}
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
