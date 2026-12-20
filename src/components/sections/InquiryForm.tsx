"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Send } from "lucide-react";
import { properties } from "@/data/properties";
import { formatPrice } from "@/lib/format";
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
import { useSearch } from "@/components/property/SearchContext";

const inquiryTypes = ["Buying", "Renting", "Property valuation", "General inquiry"];
const order = [
  "inquiry-name",
  "inquiry-email",
  "inquiry-phone",
  "inquiry-property",
  "inquiry-type",
  "inquiry-message",
];

export function InquiryForm() {
  const { inquiryProperty, setInquiryProperty } = useSearch();
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  const selected = properties.find((p) => p.slug === inquiryProperty);

  const set = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string | undefined> = {
      "inquiry-name": nameError(values.name),
      "inquiry-email": emailError(values.email),
      "inquiry-phone": phoneError(values.phone),
      "inquiry-property": inquiryProperty
        ? undefined
        : "Please select a property (or choose a general inquiry below).",
      "inquiry-type": values.type ? undefined : "Please choose an inquiry type.",
      "inquiry-message": messageError(values.message),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      focusFirstError(order, next);
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    setValues({ name: "", email: "", phone: "", type: "", message: "" });
    setInquiryProperty("");
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="inquiry" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Make an Inquiry"
            title="Tell us what you're looking for"
            intro="Choose a demonstration property or ask a general question — a consultant would normally reply within one working day."
          />
          {selected ? (
            <div className="mt-8 flex gap-4 border border-line bg-mist p-4">
              <Image
                src={selected.images[0].src}
                alt={selected.images[0].alt}
                width={112}
                height={84}
                className="h-21 w-28 shrink-0 object-cover"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-brass-dark uppercase">
                  Selected property
                </p>
                <p className="mt-1 font-display text-lg leading-snug font-medium text-ink">
                  {selected.title}
                </p>
                <p className="text-sm text-muted">{selected.location}</p>
                <p className="mt-1 font-display text-lg font-semibold text-brass-dark">
                  {formatPrice(selected)}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-8 border-l-2 border-brass bg-mist px-4 py-3 text-sm leading-relaxed text-muted">
              Tip: use the <strong className="text-ink">Enquire</strong> link on any
              property card and it will be selected here automatically.
            </p>
          )}
        </Reveal>

        <Reveal delay={120}>
          {submitted ? (
            <div role="status" className="border border-brass/60 bg-mist px-6 py-12 text-center sm:px-10">
              <CheckCircle2 className="mx-auto h-12 w-12 text-brass-dark" aria-hidden />
              <h3 className="mt-4 font-display text-3xl font-medium text-ink">
                Thank you, {values.name.trim().split(" ")[0]}.
              </h3>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
                Your {values.type.toLowerCase()} inquiry
                {selected ? (
                  <>
                    {" "}
                    about <strong className="text-ink">{selected.title}</strong>
                  </>
                ) : null}{" "}
                is ready. This is a demonstration form —{" "}
                <strong className="text-ink">nothing has been sent</strong> and no agent
                has been contacted.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-7 min-h-12 cursor-pointer bg-ink px-7 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-label="Property inquiry form">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="inquiry-name" label="Full name" error={errors["inquiry-name"]}>
                  <input
                    id="inquiry-name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={set("name")}
                    aria-invalid={!!errors["inquiry-name"]}
                    aria-describedby={describedBy("inquiry-name", errors["inquiry-name"])}
                    className={inputCls(errors["inquiry-name"])}
                    placeholder="Your full name"
                  />
                </Field>
                <Field id="inquiry-email" label="Email" error={errors["inquiry-email"]}>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={set("email")}
                    aria-invalid={!!errors["inquiry-email"]}
                    aria-describedby={describedBy("inquiry-email", errors["inquiry-email"])}
                    className={inputCls(errors["inquiry-email"])}
                    placeholder="name@example.com"
                  />
                </Field>
                <Field
                  id="inquiry-phone"
                  label="Phone"
                  error={errors["inquiry-phone"]}
                  hint="Pakistani mobile, e.g. 0300 1234567"
                >
                  <input
                    id="inquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={set("phone")}
                    aria-invalid={!!errors["inquiry-phone"]}
                    aria-describedby={describedBy("inquiry-phone", errors["inquiry-phone"])}
                    className={inputCls(errors["inquiry-phone"])}
                    placeholder="+92 300 1234567"
                  />
                </Field>
                <Field id="inquiry-type" label="Inquiry type" error={errors["inquiry-type"]}>
                  <select
                    id="inquiry-type"
                    name="type"
                    value={values.type}
                    onChange={set("type")}
                    aria-invalid={!!errors["inquiry-type"]}
                    aria-describedby={describedBy("inquiry-type", errors["inquiry-type"])}
                    className={inputCls(errors["inquiry-type"])}
                  >
                    <option value="">Select inquiry type</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  id="inquiry-property"
                  label="Selected property"
                  error={errors["inquiry-property"]}
                  className="sm:col-span-2"
                >
                  <select
                    id="inquiry-property"
                    name="property"
                    value={inquiryProperty}
                    onChange={(e) => { setInquiryProperty(e.target.value); setSubmitted(false); }}
                    aria-invalid={!!errors["inquiry-property"]}
                    aria-describedby={describedBy(
                      "inquiry-property",
                      errors["inquiry-property"],
                    )}
                    className={inputCls(errors["inquiry-property"])}
                  >
                    <option value="">Select a demonstration property</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.title} — {p.location} ({formatPrice(p)})
                      </option>
                    ))}
                  </select>
                </Field>
                <Field
                  id="inquiry-message"
                  label="Message"
                  error={errors["inquiry-message"]}
                  className="sm:col-span-2"
                >
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={set("message")}
                    aria-invalid={!!errors["inquiry-message"]}
                    aria-describedby={describedBy("inquiry-message", errors["inquiry-message"])}
                    className={`${inputCls(errors["inquiry-message"])} py-3`}
                    placeholder="I would like to arrange a viewing this weekend…"
                  />
                </Field>
              </div>
              <button
                type="submit"
                className="mt-7 flex min-h-12 cursor-pointer items-center gap-2 bg-ink px-8 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
              >
                Send Inquiry <Send className="h-4 w-4" aria-hidden />
              </button>
              <p className="mt-3 text-xs text-muted">
                Demonstration form — submissions stay in your browser and are never sent.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
