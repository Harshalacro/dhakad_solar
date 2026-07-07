"use client";

import { FormEvent, useState } from "react";
import { WhatsAppIcon } from "@/components/motifs/WhatsAppIcon";
import { siteConfig, whatsappLink } from "@/lib/config";

type Status = "idle" | "submitting" | "success" | "error";

const propertyTypes = ["Residential", "Commercial", "Industrial"] as const;
const billRanges = [
  "Under ₹2,000/month",
  "₹2,000 – ₹5,000/month",
  "₹5,000 – ₹15,000/month",
  "Above ₹15,000/month",
];

function buildWhatsappMessage(form: Record<string, string>) {
  const lines = [
    "Hi Dhakad Solar, I'd like a solar consultation.",
    form.name && `Name: ${form.name}`,
    form.city && `City: ${form.city}`,
    form.propertyType && `Property type: ${form.propertyType}`,
    form.billRange && `Monthly bill: ${form.billRange}`,
    form.message && `Message: ${form.message}`,
  ].filter(Boolean);
  return lines.join("\n");
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    propertyType: propertyTypes[0] as string,
    billRange: billRanges[0],
    message: "",
  });

  const update = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (siteConfig.web3formsAccessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("error");
      setErrorMessage(
        "Form delivery isn't configured yet — add a Web3Forms access key in src/lib/config.ts. Meanwhile, use the WhatsApp button below."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: siteConfig.web3formsAccessKey,
          subject: `New solar enquiry from ${form.name || "website visitor"}`,
          from_name: siteConfig.name,
          name: form.name,
          phone: form.phone,
          email: form.email,
          city: form.city,
          property_type: form.propertyType,
          monthly_bill: form.billRange,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setForm({
          name: "",
          phone: "",
          email: "",
          city: "",
          propertyType: propertyTypes[0],
          billRange: billRanges[0],
          message: "",
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending your enquiry. Please try again or reach us on WhatsApp."
      );
    }
  }

  return (
    <div className="rounded-2xl border border-navy-900/8 bg-white p-8">
      <h2 className="text-2xl font-bold text-navy-900">Request a free consultation</h2>
      <p className="mt-2 text-sm text-navy-600">
        Fill in your details and our team will get back to you within one
        business day.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" required>
            <input
              required
              type="text"
              value={form.name}
              onChange={update("name")}
              className="form-input"
              placeholder="Your name"
            />
          </Field>
          <Field label="Phone Number" required>
            <input
              required
              type="tel"
              value={form.phone}
              onChange={update("phone")}
              className="form-input"
              placeholder="10-digit mobile number"
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email">
            <input
              type="email"
              value={form.email}
              onChange={update("email")}
              className="form-input"
              placeholder="you@example.com"
            />
          </Field>
          <Field label="City">
            <input
              type="text"
              value={form.city}
              onChange={update("city")}
              className="form-input"
              placeholder="Where's the property located?"
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Property Type">
            <select value={form.propertyType} onChange={update("propertyType")} className="form-input">
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Average Monthly Electricity Bill">
            <select value={form.billRange} onChange={update("billRange")} className="form-input">
              {billRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Message">
          <textarea
            value={form.message}
            onChange={update("message")}
            rows={4}
            className="form-input resize-none"
            placeholder="Tell us about your roof, timeline or any questions"
          />
        </Field>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-full bg-sun-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-sun-400 disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send Enquiry"}
          </button>
          <a
            href={whatsappLink(buildWhatsappMessage(form))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959]"
          >
            <WhatsAppIcon />
            Send via WhatsApp Instead
          </a>
        </div>

        {status === "success" ? (
          <p className="rounded-lg bg-sun-50 px-4 py-3 text-sm font-medium text-sun-700">
            Thanks! Your enquiry has been sent — we&apos;ll contact you shortly.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {errorMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-navy-800">
        {label}
        {required ? <span className="text-sun-600"> *</span> : null}
      </span>
      {children}
    </label>
  );
}
