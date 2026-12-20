"use client";
import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown, Loader2 } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { budgets, serviceOptions } from "@/content/contact";
import { site } from "@/content/site";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<keyof ContactInput, string>>;
type Field = keyof ContactInput;

const empty: ContactInput = { name: "", email: "", company: "", service: "", budget: "", details: "", website: "" };
const control = "w-full rounded-xl border bg-ink/60 px-4 text-bone placeholder:text-mute transition-colors focus:border-accent focus:outline-none";

function Row({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-bone/80">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const bind = (k: Field) => ({
    id: k, name: k, value: values[k] ?? "",
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    className: cn(control, errors[k] ? "border-red-400/70" : "border-white/10"),
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
    },
  });

  const focusFirst = (errs: Errors) => {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as Field;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      focusFirst(errs);
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("success"); setValues(empty); setErrors({}); return; }
      if (res.status === 400 && data.errors) { setErrors(data.errors); focusFirst(data.errors); setStatus("idle"); return; }
      setMessage(data.message ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setMessage("Network error. Check your connection and try again.");
      setStatus("error");
    }
  };

  const busy = status === "submitting";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/5 px-5 py-28 md:px-8 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-160 rounded-full bg-[radial-gradient(closest-side,rgba(200,255,61,0.08),transparent)]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="08" label="Contact" />
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5.4vw,5rem)] font-semibold uppercase leading-[0.95] tracking-[-0.035em]">
            Your next big move <span className="text-accent">starts here.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-bone/70">Have a vision? Let’s turn it into something extraordinary.</p>
          <a href={`mailto:${site.email}`} className="mt-10 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-lg transition-colors hover:border-accent hover:text-accent">
            {site.email} <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl md:p-10">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div key="done" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex min-h-96 flex-col items-start justify-center">
                  <span className="grid size-14 place-items-center rounded-full bg-accent text-ink"><Check size={26} /></span>
                  <h3 className="mt-6 font-display text-3xl font-medium tracking-tight">Message sent.</h3>
                  <p className="mt-3 max-w-md text-bone/70">Thank you. We will review your details and get back to you soon.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-8 h-12 rounded-full border border-white/20 px-6 text-sm transition-colors hover:border-accent hover:text-accent">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" ref={formRef} noValidate onSubmit={onSubmit} exit={{ opacity: 0 }} className="grid gap-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <Row id="name" label="Name" error={errors.name}><input {...bind("name")} type="text" autoComplete="name" className={bind("name").className + " h-14"} /></Row>
                    <Row id="email" label="Email" error={errors.email}><input {...bind("email")} type="email" autoComplete="email" className={bind("email").className + " h-14"} /></Row>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Row id="company" label="Company (optional)" error={errors.company}><input {...bind("company")} type="text" autoComplete="organization" className={bind("company").className + " h-14"} /></Row>
                    <Row id="service" label="Service required" error={errors.service}>
                      <div className="relative">
                        <select {...bind("service")} className={bind("service").className + " h-14 appearance-none pr-10"}>
                          <option value="" disabled>Select a service</option>
                          {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mute" />
                      </div>
                    </Row>
                  </div>
                  <Row id="budget" label="Project budget" error={errors.budget}>
                    <div className="relative">
                      <select {...bind("budget")} className={bind("budget").className + " h-14 appearance-none pr-10"}>
                        <option value="" disabled>Select a range</option>
                        {budgets.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                      <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mute" />
                    </div>
                  </Row>
                  <Row id="details" label="Project details" error={errors.details}>
                    <textarea {...bind("details")} rows={5} className={bind("details").className + " resize-y py-4"} />
                  </Row>

                  {/* Honeypot: hidden from people and screen readers */}
                  <div aria-hidden className="absolute -left-2499.75 h-0 w-0 overflow-hidden opacity-0">
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website ?? ""}
                      onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} />
                  </div>

                  {status === "error" && <p role="alert" className="text-sm text-red-400">{message}</p>}

                  <button type="submit" disabled={busy} aria-busy={busy}
                    className="group relative mt-2 inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-accent px-8 font-medium text-ink transition-transform active:scale-[0.98] disabled:opacity-80 md:w-fit">
                    <span aria-hidden className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
                    <span className="relative flex items-center gap-2">
                      {busy ? <><Loader2 size={18} className="animate-spin" /> Sending…</> : <>Send message <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></>}
                    </span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
