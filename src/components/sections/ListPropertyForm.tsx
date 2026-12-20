"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, ImagePlus, Send, X } from "lucide-react";
import {
  countError,
  emailError,
  focusFirstError,
  messageError,
  nameError,
  phoneError,
  positiveNumberError,
} from "@/lib/validation";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Field, describedBy, inputCls } from "@/components/ui/FormField";

const MAX_IMAGES = 8;
const MAX_SIZE = 5 * 1024 * 1024;
const order = [
  "list-owner",
  "list-phone",
  "list-email",
  "list-title",
  "list-type",
  "list-location",
  "list-price",
  "list-bedrooms",
  "list-bathrooms",
  "list-area",
  "list-description",
];

interface Preview {
  url: string;
  name: string;
}

const initial = {
  owner: "",
  phone: "",
  email: "",
  title: "",
  type: "",
  location: "",
  price: "",
  bedrooms: "",
  bathrooms: "",
  area: "",
  areaUnit: "Marla",
  description: "",
};

export function ListPropertyForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [previews, setPreviews] = useState<Preview[]>([]);
  const [imageError, setImageError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const previewsRef = useRef<Preview[]>([]);
  useEffect(() => {
    previewsRef.current = previews;
  }, [previews]);

  useEffect(
    () => () => previewsRef.current.forEach((p) => URL.revokeObjectURL(p.url)),
    [],
  );

  const set = (key: keyof typeof initial) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = [...(e.target.files ?? [])];
    e.target.value = "";
    if (!files.length) return;
    const problems: string[] = [];
    const accepted: Preview[] = [];
    for (const file of files) {
      if (!file.type.startsWith("image/")) {
        problems.push(`“${file.name}” is not an image file.`);
      } else if (file.size > MAX_SIZE) {
        problems.push(`“${file.name}” is larger than 5 MB.`);
      } else if (previews.length + accepted.length >= MAX_IMAGES) {
        problems.push(`You can preview at most ${MAX_IMAGES} images.`);
        break;
      } else {
        accepted.push({ url: URL.createObjectURL(file), name: file.name });
      }
    }
    setPreviews((p) => [...p, ...accepted]);
    setImageError(problems.length ? problems.join(" ") : undefined);
  };

  const removePreview = (url: string) => {
    URL.revokeObjectURL(url);
    setPreviews((p) => p.filter((x) => x.url !== url));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string | undefined> = {
      "list-owner": nameError(values.owner),
      "list-phone": phoneError(values.phone),
      "list-email": emailError(values.email),
      "list-title": values.title.trim()
        ? values.title.trim().length < 5
          ? "Give your property a slightly longer title."
          : undefined
        : "Please enter a property title.",
      "list-type": values.type ? undefined : "Please select a property type.",
      "list-location": values.location.trim()
        ? undefined
        : "Please enter the property location (area and city).",
      "list-price": positiveNumberError(values.price, "the expected price in PKR"),
      "list-bedrooms": countError(values.bedrooms, "the number of bedrooms"),
      "list-bathrooms": countError(values.bathrooms, "the number of bathrooms"),
      "list-area": positiveNumberError(values.area, "the property area"),
      "list-description": messageError(values.description, 20),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      focusFirstError(order, next);
      return;
    }
    setSubmitted(true);
  };

  const reset = () => {
    previews.forEach((p) => URL.revokeObjectURL(p.url));
    setPreviews([]);
    setValues(initial);
    setErrors({});
    setImageError(undefined);
    setSubmitted(false);
  };

  return (
    <section id="list-property" className="bg-night py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="List Your Property"
            title="Selling or renting out your home?"
            intro="Share the details below and preview your photos. In the live service a consultant would verify everything with you before publishing."
          />
        </Reveal>

        <Reveal delay={120} className="mt-12">
          {submitted ? (
            <div role="status" className="border border-brass/60 bg-white/5 px-6 py-12 text-center sm:px-10">
              <CheckCircle2 className="mx-auto h-12 w-12 text-brass" aria-hidden />
              <h3 className="mt-4 font-display text-3xl font-medium">
                Thank you, {values.owner.trim().split(" ")[0]}.
              </h3>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-white/75">
                Your submission for{" "}
                <strong className="text-white">{values.title.trim()}</strong> (
                {values.location.trim()}) with {previews.length}{" "}
                {previews.length === 1 ? "photo" : "photos"} is ready. This is a
                frontend demonstration —{" "}
                <strong className="text-white">
                  your property has not been published
                </strong>{" "}
                and nothing has been sent or uploaded.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-7 min-h-12 cursor-pointer bg-brass px-7 text-sm font-semibold tracking-[0.14em] text-night uppercase transition-colors hover:bg-white"
              >
                List Another Property
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              aria-label="List your property form"
              className="bg-white p-6 text-ink sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Field id="list-owner" label="Owner name" error={errors["list-owner"]}>
                  <input id="list-owner" autoComplete="name" value={values.owner} onChange={set("owner")} aria-invalid={!!errors["list-owner"]} aria-describedby={describedBy("list-owner", errors["list-owner"])} className={inputCls(errors["list-owner"])} placeholder="Your full name" />
                </Field>
                <Field id="list-phone" label="Contact number" error={errors["list-phone"]} hint="Pakistani mobile, e.g. 0300 1234567">
                  <input id="list-phone" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} aria-invalid={!!errors["list-phone"]} aria-describedby={describedBy("list-phone", errors["list-phone"])} className={inputCls(errors["list-phone"])} placeholder="+92 300 1234567" />
                </Field>
                <Field id="list-email" label="Email" error={errors["list-email"]}>
                  <input id="list-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors["list-email"]} aria-describedby={describedBy("list-email", errors["list-email"])} className={inputCls(errors["list-email"])} placeholder="name@example.com" />
                </Field>
                <Field id="list-title" label="Property title" error={errors["list-title"]}>
                  <input id="list-title" value={values.title} onChange={set("title")} aria-invalid={!!errors["list-title"]} aria-describedby={describedBy("list-title", errors["list-title"])} className={inputCls(errors["list-title"])} placeholder="e.g. Corner house near park" />
                </Field>
                <Field id="list-type" label="Property type" error={errors["list-type"]}>
                  <select id="list-type" value={values.type} onChange={set("type")} aria-invalid={!!errors["list-type"]} aria-describedby={describedBy("list-type", errors["list-type"])} className={inputCls(errors["list-type"])}>
                    <option value="">Select property type</option>
                    {["Apartment", "House", "Luxury Villa", "Commercial", "Plot"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field id="list-location" label="Location" error={errors["list-location"]}>
                  <input id="list-location" value={values.location} onChange={set("location")} aria-invalid={!!errors["list-location"]} aria-describedby={describedBy("list-location", errors["list-location"])} className={inputCls(errors["list-location"])} placeholder="e.g. DHA Phase 6, Islamabad" />
                </Field>
                <Field id="list-price" label="Expected price (PKR)" error={errors["list-price"]} hint="Total price, or monthly rent">
                  <input id="list-price" inputMode="numeric" value={values.price} onChange={set("price")} aria-invalid={!!errors["list-price"]} aria-describedby={describedBy("list-price", errors["list-price"])} className={inputCls(errors["list-price"])} placeholder="e.g. 42500000" />
                </Field>
                <Field id="list-bedrooms" label="Bedrooms" error={errors["list-bedrooms"]}>
                  <input id="list-bedrooms" type="number" min={0} max={50} value={values.bedrooms} onChange={set("bedrooms")} aria-invalid={!!errors["list-bedrooms"]} aria-describedby={describedBy("list-bedrooms", errors["list-bedrooms"])} className={inputCls(errors["list-bedrooms"])} placeholder="4" />
                </Field>
                <Field id="list-bathrooms" label="Bathrooms" error={errors["list-bathrooms"]}>
                  <input id="list-bathrooms" type="number" min={0} max={50} value={values.bathrooms} onChange={set("bathrooms")} aria-invalid={!!errors["list-bathrooms"]} aria-describedby={describedBy("list-bathrooms", errors["list-bathrooms"])} className={inputCls(errors["list-bathrooms"])} placeholder="5" />
                </Field>
                <Field id="list-area" label="Property area" error={errors["list-area"]}>
                  <div className="flex gap-2">
                    <input id="list-area" inputMode="decimal" value={values.area} onChange={set("area")} aria-invalid={!!errors["list-area"]} aria-describedby={describedBy("list-area", errors["list-area"])} className={`${inputCls(errors["list-area"])} min-w-0 flex-1`} placeholder="10" />
                    <label className="sr-only" htmlFor="list-area-unit">Area unit</label>
                    <select id="list-area-unit" value={values.areaUnit} onChange={set("areaUnit")} className="min-h-12 w-24 shrink-0 border border-line bg-white px-3 text-[15px] text-ink focus:border-brass-dark focus:outline-none sm:w-28">
                      {["Marla", "Kanal", "Sq Ft"].map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </Field>
                <Field id="list-description" label="Property description" error={errors["list-description"]} className="sm:col-span-2 lg:col-span-3">
                  <textarea id="list-description" rows={4} value={values.description} onChange={set("description")} aria-invalid={!!errors["list-description"]} aria-describedby={describedBy("list-description", errors["list-description"])} className={`${inputCls(errors["list-description"])} py-3`} placeholder="Tell buyers what makes your home special — light, layout, street, nearby schools…" />
                </Field>
              </div>

              <div className="mt-7">
                <p id="list-images-label" className="text-sm font-semibold text-ink">
                  Property images
                </p>
                <p className="mt-1 text-xs text-muted">
                  Preview only — images stay on your device and are never uploaded in this
                  demo. Up to {MAX_IMAGES} images, 5 MB each.
                </p>
                <input
                  ref={fileRef}
                  id="list-images"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={onFiles}
                  aria-labelledby="list-images-label"
                  className="sr-only"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="mt-3 flex min-h-12 cursor-pointer items-center gap-2 border border-dashed border-brass-dark px-6 text-sm font-semibold text-brass-dark transition-colors hover:bg-mist"
                >
                  <ImagePlus className="h-5 w-5" aria-hidden /> Select Images to Preview
                </button>
                {imageError ? (
                  <p role="alert" className="mt-2 text-sm font-medium text-red-700">
                    {imageError}
                  </p>
                ) : null}
                {previews.length > 0 ? (
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Selected image previews">
                    {previews.map((p) => (
                      <li key={p.url} className="relative">
                        {/* Local object-URL preview; next/image cannot optimise blob URLs. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.url} alt={`Preview of ${p.name}`} className="aspect-[4/3] w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removePreview(p.url)}
                          aria-label={`Remove image ${p.name}`}
                          className="absolute top-1.5 right-1.5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-ink/85 text-white transition-colors hover:bg-red-700"
                        >
                          <X className="h-5 w-5" aria-hidden />
                        </button>
                        <p className="mt-1 truncate text-xs text-muted">{p.name}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <button
                type="submit"
                className="mt-8 flex min-h-12 cursor-pointer items-center gap-2 bg-ink px-8 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
              >
                Submit Property <Send className="h-4 w-4" aria-hidden />
              </button>
              <p className="mt-3 text-xs text-muted">
                Demonstration form — your property will not be published and nothing is sent.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
