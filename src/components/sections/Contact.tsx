"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { agency } from "@/data/content";
import { openStatus, weekHours } from "@/lib/hours";
import {
  emailError,
  focusFirstError,
  messageError,
  nameError,
  phoneError,
} from "@/lib/validation";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Field, describedBy, inputCls } from "@/components/ui/FormField";
import { SocialIcons } from "@/components/ui/SocialIcons";

const MAPS_QUERY = encodeURIComponent("Blue Area, Islamabad");
const order = ["contact-name", "contact-email", "contact-phone", "contact-message"];

export function Contact() {
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()));
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  const set = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string | undefined> = {
      "contact-name": nameError(values.name),
      "contact-email": emailError(values.email),
      "contact-phone": phoneError(values.phone, false),
      "contact-message": messageError(values.message),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      focusFirstError(order, next);
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact & Location"
            title="Visit our office"
            intro="Demonstration contact details for the ESTATE & CO. concept — the address, phone and email below are not real."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="border border-line bg-white">
              <div className="relative flex aspect-[16/9] flex-col items-center justify-center overflow-hidden bg-night px-6 text-center text-white">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25 [background-image:linear-gradient(#ffffff22_1px,transparent_1px),linear-gradient(90deg,#ffffff22_1px,transparent_1px)] [background-size:44px_44px]"
                />
                <MapPin className="relative h-10 w-10 text-brass" aria-hidden />
                <p className="relative mt-3 font-display text-2xl font-medium">
                  Blue Area, Islamabad
                </p>
                <p className="relative mt-1 text-sm text-white/70">
                  Map preview — demonstration location
                </p>
                <div className="relative mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-2 bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-brass hover:text-white"
                  >
                    <MapPin className="h-4 w-4" aria-hidden /> Open in Google Maps
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-2 border border-white/50 px-5 text-sm font-semibold text-white transition-colors hover:border-brass hover:text-brass"
                  >
                    <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                  </a>
                </div>
              </div>
              <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                    Office
                  </h3>
                  <p className="mt-3 flex items-start gap-2.5 text-[15px] text-ink">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-dark" aria-hidden />
                    {agency.address}
                  </p>
                  <p className="mt-2.5">
                    <a href={agency.phoneHref} className="flex min-h-11 items-center gap-2.5 text-[15px] font-medium text-ink hover:text-brass-dark">
                      <Phone className="h-5 w-5 shrink-0 text-brass-dark" aria-hidden />
                      {agency.phoneDisplay}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${agency.email}`} className="flex min-h-11 items-center gap-2.5 text-[15px] font-medium break-all text-ink hover:text-brass-dark">
                      <Mail className="h-5 w-5 shrink-0 text-brass-dark" aria-hidden />
                      {agency.email}
                    </a>
                  </p>
                  <div className="mt-3">
                    <SocialIcons />
                  </div>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                    <Clock className="h-4 w-4 text-brass-dark" aria-hidden /> Opening hours
                  </h3>
                  {status ? (
                    <p
                      role="status"
                      className={`mt-3 inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold ${
                        status.open ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`h-2 w-2 rounded-full ${status.open ? "bg-emerald-600" : "bg-red-600"}`}
                      />
                      {status.message}
                    </p>
                  ) : null}
                  <table className="mt-3 w-full text-sm">
                    <caption className="sr-only">
                      Office opening hours, Monday to Sunday, Pakistan time
                    </caption>
                    <tbody>
                      {weekHours.map((d, i) => {
                        const isToday = status?.todayIndex === i;
                        return (
                          <tr
                            key={d.day}
                            aria-current={isToday ? "date" : undefined}
                            className={isToday ? "bg-mist font-semibold text-ink" : "text-muted"}
                          >
                            <th scope="row" className="py-1.5 pr-3 text-left font-medium">
                              {d.day}
                              {isToday ? <span className="text-brass-dark"> · Today</span> : null}
                            </th>
                            <td className="py-1.5 text-right">{d.label}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {submitted ? (
              <div role="status" className="flex h-full flex-col items-center justify-center border border-brass/60 bg-white px-6 py-12 text-center sm:px-10">
                <CheckCircle2 className="h-12 w-12 text-brass-dark" aria-hidden />
                <h3 className="mt-4 font-display text-3xl font-medium text-ink">
                  Message ready, {values.name.trim().split(" ")[0]}.
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">
                  This is a demonstration contact form —{" "}
                  <strong className="text-ink">nothing has been sent</strong>. For a real
                  conversation, the office phone and email are on this page.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setValues({ name: "", email: "", phone: "", message: "" });
                    setErrors({});
                    setSubmitted(false);
                  }}
                  className="mt-7 min-h-12 cursor-pointer bg-ink px-7 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                aria-label="Contact form"
                className="border border-line bg-white p-6 sm:p-8"
              >
                <h3 className="font-display text-2xl font-medium text-ink">Send a message</h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <Field id="contact-name" label="Full name" error={errors["contact-name"]}>
                    <input id="contact-name" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors["contact-name"]} aria-describedby={describedBy("contact-name", errors["contact-name"])} className={inputCls(errors["contact-name"])} placeholder="Your full name" />
                  </Field>
                  <Field id="contact-email" label="Email" error={errors["contact-email"]}>
                    <input id="contact-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors["contact-email"]} aria-describedby={describedBy("contact-email", errors["contact-email"])} className={inputCls(errors["contact-email"])} placeholder="name@example.com" />
                  </Field>
                  <Field id="contact-phone" label="Phone (optional)" error={errors["contact-phone"]} className="sm:col-span-2">
                    <input id="contact-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} aria-invalid={!!errors["contact-phone"]} aria-describedby={describedBy("contact-phone", errors["contact-phone"])} className={inputCls(errors["contact-phone"])} placeholder="+92 300 1234567" />
                  </Field>
                  <Field id="contact-message" label="Message" error={errors["contact-message"]} className="sm:col-span-2">
                    <textarea id="contact-message" rows={5} value={values.message} onChange={set("message")} aria-invalid={!!errors["contact-message"]} aria-describedby={describedBy("contact-message", errors["contact-message"])} className={`${inputCls(errors["contact-message"])} py-3`} placeholder="How can we help you find your next home?" />
                  </Field>
                </div>
                <button
                  type="submit"
                  className="mt-7 flex min-h-12 cursor-pointer items-center gap-2 bg-ink px-8 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
                >
                  Send Message <Send className="h-4 w-4" aria-hidden />
                </button>
                <p className="mt-3 text-xs text-muted">
                  Demonstration form — messages stay in your browser and are never sent.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
