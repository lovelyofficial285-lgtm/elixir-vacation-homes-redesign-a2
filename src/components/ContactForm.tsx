"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { PREFERRED_SERVICES } from "@/lib/data";
import { inquirySchema } from "@/lib/validation";
import { EASE_LUXURY } from "@/lib/motion";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClasses =
  "w-full border-b border-obsidian/20 bg-transparent py-3 text-[15px] text-obsidian placeholder:text-stone/60 outline-none transition-colors focus:border-champagne";

const labelClasses = "text-[11px] font-medium uppercase tracking-[0.24em] text-stone";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});

    const formData = new FormData(e.currentTarget);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      preferredService: String(formData.get("preferredService") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]);
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setStatusMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setStatusMessage(data.message ?? "Thank you — your inquiry has been received.");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
      setStatusMessage("Something went wrong. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_LUXURY }}
        className="flex min-h-[320px] flex-col justify-center gap-4 border border-obsidian/10 p-10"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-champagne">Inquiry Received</span>
        <p className="font-display text-2xl text-obsidian sm:text-3xl">{statusMessage}</p>
        <p className="text-sm leading-relaxed text-stone">
          A member of the Elixir team will be in touch shortly to begin curating your stay.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className={labelClasses}>
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            className={fieldClasses}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && (
            <p id="fullName-error" className="text-xs text-red-800">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
            className={fieldClasses}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-red-800">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelClasses}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+971 5X XXX XXXX"
            className={fieldClasses}
            aria-invalid={Boolean(errors.phone)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="preferredService" className={labelClasses}>
            Preferred Service
          </label>
          <div className="relative">
            <select
              id="preferredService"
              name="preferredService"
              defaultValue=""
              className={`${fieldClasses} appearance-none pr-6`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {PREFERRED_SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-stone">▾</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about the stay you're envisioning..."
          className={`${fieldClasses} resize-none`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-red-800">
            {errors.message}
          </p>
        )}
      </div>

      {status === "error" && <p className="text-sm text-red-800">{statusMessage}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group relative inline-flex w-fit items-center gap-2.5 overflow-hidden border border-obsidian px-9 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-obsidian transition-colors duration-500 hover:text-ivory disabled:opacity-60"
      >
        <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-obsidian transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
        {status === "submitting" ? "Sending..." : "Submit Inquiry"}
        <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
      </button>
    </form>
  );
}
