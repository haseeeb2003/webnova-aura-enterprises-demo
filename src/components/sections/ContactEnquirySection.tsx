"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type {
  BrandSettings,
  ContactSettings,
  PageContent,
  ServiceItem,
} from "@/types/cms";
import { SpeechBadge } from "@/components/ui/SpeechBadge";
import { RollingPillButton } from "@/components/ui/RollingPillButton";

export interface ContactEnquirySectionProps {
  brand: BrandSettings;
  pages: PageContent;
  contact: ContactSettings;
  services: ServiceItem[];
  standalone?: boolean;
}

interface EnquiryFormState {
  fullName: string;
  email: string;
  phone: string;
  serviceInterest: string;
  timeline: string;
  message: string;
  websiteHoneypot: string;
  consentAccepted: boolean;
}

interface ValidationErrors {
  fullName?: string;
  email?: string;
  serviceInterest?: string;
  message?: string;
  consentAccepted?: string;
  form?: string;
}

const TIMELINE_OPTIONS = [
  "Flexible / Exploring Scope",
  "Within 2 Weeks",
  "2–4 Weeks",
  "1–2 Months",
  "Ongoing Redesign & Maintenance",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactEnquirySection({
  brand,
  pages,
  contact,
  services,
  standalone = false,
}: ContactEnquirySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const HeadingTag = standalone ? "h1" : "h2";

  const visibleServices = [...(services ?? [])]
    .filter((s) => s.isVisible !== false)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const serviceOptions = [
    ...visibleServices.map((s) => s.title),
    "General Website Enquiry",
  ];

  const [formData, setFormData] = useState<EnquiryFormState>({
    fullName: "",
    email: "",
    phone: "",
    serviceInterest: serviceOptions[0] || "General Website Enquiry",
    timeline: TIMELINE_OPTIONS[0],
    message: "",
    websiteHoneypot: "",
    consentAccepted: false,
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    emailNotificationSent: boolean;
  } | null>(null);

  const validate = (data: EnquiryFormState): ValidationErrors => {
    const nextErrors: ValidationErrors = {};

    if (!data.fullName || data.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Please enter your full name (at least 2 characters).";
    }

    if (!data.email || !EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address (e.g. name@example.com).";
    }

    if (!data.serviceInterest || !data.serviceInterest.trim()) {
      nextErrors.serviceInterest = "Please select a service interest.";
    }

    if (!data.message || data.message.trim().length < 10) {
      nextErrors.message =
        "Please describe your project goals (at least 10 characters).";
    }

    if (!data.consentAccepted) {
      nextErrors.consentAccepted =
        "Please confirm you have read the Demo Privacy Notice before submitting.";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof EnquiryFormState,
    value: string | boolean
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof ValidationErrors] || errors.form) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
        form: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Strict client-side validation BEFORE network call
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          serviceInterest: formData.serviceInterest,
          timeline: formData.timeline,
          message: formData.message.trim(),
          websiteHoneypot: formData.websiteHoneypot,
          consentAccepted: formData.consentAccepted,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload?.ok === false) {
        setErrors({
          form:
            payload?.error ||
            payload?.message ||
            "Unable to save your enquiry right now. Please check your entries and try again.",
        });
        setIsSubmitting(false);
        return;
      }

      const refId =
        payload?.id ||
        payload?.enquiryId ||
        payload?.referenceId ||
        payload?.enquiry?.id ||
        "DEMO-SAVED";

      setSubmittedResult({
        referenceId: String(refId),
        emailNotificationSent: Boolean(payload?.emailNotificationSent),
      });
    } catch {
      setErrors({
        form:
          "A network error occurred while connecting to /api/enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedResult(null);
    setErrors({});
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      serviceInterest: serviceOptions[0] || "General Website Enquiry",
      timeline: TIMELINE_OPTIONS[0],
      message: "",
      websiteHoneypot: "",
      consentAccepted: false,
    });
  };

  const contactCards = [
    {
      icon: Mail,
      title: "Public Email",
      value: contact.publicEmail,
    },
    {
      icon: Phone,
      title: "Telephone",
      value: contact.publicPhone,
    },
    {
      icon: MessageSquare,
      title: "WhatsApp",
      value: contact.whatsappDisplay,
    },
    {
      icon: MapPin,
      title: "Location & Schedule",
      value: contact.workingHoursNote
        ? `${contact.locationText} · ${contact.workingHoursNote}`
        : contact.locationText,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 lg:py-28 px-5 sm:px-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Editorial Intro + Prominent Demo Placeholder Notice + Sample Contact Cards */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 space-y-6"
        >
          <div>
            <SpeechBadge label={pages.contactBadge} bg="#FFE27A" />
            <HeadingTag
              id="contact-heading"
              className="mt-5 font-display font-bold text-[36px] sm:text-[48px] lg:text-[52px] leading-[1.04] tracking-[-0.035em] text-[#141414]"
            >
              {pages.contactHeading}
            </HeadingTag>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#4A4640]">
              {pages.contactSubtitle}
            </p>
          </div>

          {/* Prominent Sample Demo Placeholders Notice */}
          <div
            role="note"
            aria-label="Sample Demo Placeholders Notice"
            className="rounded-[24px] bg-[#FFF7D6] border-2 border-[#FFE27A] p-5 shadow-card space-y-2.5"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#FFE27A] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em]">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sample Demo Placeholders Notice</span>
            </div>
            <p className="text-[13.5px] leading-[1.6] text-[#141414]">
              {pages.contactDemoNotice}
            </p>
          </div>

          {/* Sample Contact Cards (Each explicitly badged SAMPLE / DEMO PLACEHOLDER) */}
          <div className="space-y-3">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-[22px] bg-[#FAF8F4] border border-[#141414]/10 p-4 flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-2xl bg-[#141414] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[12.5px] font-bold text-[#8C877E] uppercase tracking-[0.05em]">
                        {card.title}
                      </p>
                      <span className="inline-flex items-center rounded-full bg-[#FFE27A] border border-[#141414]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] text-[#141414]">
                        SAMPLE / DEMO PLACEHOLDER
                      </span>
                    </div>
                    <p className="mt-1 font-display font-bold text-[15px] leading-[1.4] text-[#141414] break-words">
                      {card.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Accessible Validated Enquiry Form */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="rounded-[32px] bg-[#FAF8F4] border border-[#141414]/10 p-6 sm:p-10 shadow-card">
            {submittedResult ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6 py-4"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-[#CDEFD9] border border-[#141414]/15 px-4 py-1.5 text-[12.5px] font-bold text-[#141414]">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Enquiry Persisted to Demo Database</span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#141414]">
                    Thank you — your demo enquiry is saved.
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4A4640]">
                    Your submission for <strong>{brand.officialName}</strong>{" "}
                    has been validated and stored directly in the secured
                    Owner Control Panel database.
                  </p>
                </div>

                {/* Saved Reference ID Box */}
                <div className="rounded-[22px] bg-white border border-[#141414]/12 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#8C877E]">
                      Saved Reference ID
                    </span>
                    <code className="rounded-lg bg-[#FAF8F4] border border-[#141414]/15 px-3 py-1 font-mono text-[13px] font-bold text-[#141414] break-all">
                      {submittedResult.referenceId}
                    </code>
                  </div>

                  <div className="pt-3 border-t border-[#141414]/10 flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-[#4A4640]">
                    <ShieldCheck
                      className="w-4 h-4 text-[#141414] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <p>
                      <strong>Transparent Delivery Status:</strong> This enquiry
                      is stored in the Owner Dashboard (
                      <Link
                        href="/admin"
                        className="font-semibold text-[#141414] underline underline-offset-4"
                      >
                        /admin
                      </Link>
                      ).{" "}
                      {submittedResult.emailNotificationSent
                        ? "An email notification was triggered."
                        : "Outbound email notifications are not configured in zero-budget demo mode."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <RollingPillButton
                    label="Submit Another Test Enquiry"
                    onClick={resetForm}
                    variant="dark"
                  />
                  <RollingPillButton
                    label="Open Owner Dashboard"
                    href="/admin"
                    variant="outline"
                  />
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Project enquiry form"
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#141414]/10">
                  <h3 className="font-display font-bold text-[22px] tracking-[-0.025em] text-[#141414]">
                    Send a Project Brief
                  </h3>
                  <span className="text-[12.5px] font-medium text-[#8C877E]">
                    Fields marked * are required
                  </span>
                </div>

                {errors.form && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-[#FFE5DF] border border-[#FF5A36]/50 px-4 py-3 text-[13.5px] font-semibold text-[#9F240B]"
                  >
                    {errors.form}
                  </div>
                )}

                {/* Honeypot (Hidden from humans, catches automated spam bots) */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="enquiry-websiteHoneypot">
                    Leave this field empty
                  </label>
                  <input
                    id="enquiry-websiteHoneypot"
                    name="websiteHoneypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.websiteHoneypot}
                    onChange={(e) =>
                      handleChange("websiteHoneypot", e.target.value)
                    }
                  />
                </div>

                {/* Row 1: Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-fullName"
                      className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-fullName"
                      name="fullName"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder="e.g. Ayesha Khan"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "err-fullName" : undefined
                      }
                      className={`w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#8C877E] border transition-colors ${
                        errors.fullName
                          ? "border-[#D9381E]"
                          : "border-[#141414]/15 focus:border-[#141414]"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="err-fullName"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-semibold text-[#C82E14]"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className={`w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#8C877E] border transition-colors ${
                        errors.email
                          ? "border-[#D9381E]"
                          : "border-[#141414]/15 focus:border-[#141414]"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="err-email"
                        role="alert"
                        className="mt-1.5 text-[12.5px] font-semibold text-[#C82E14]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+92 300 0000000"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#8C877E] border border-[#141414]/15 focus:border-[#141414] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-timeline"
                      className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="enquiry-timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={(e) => handleChange("timeline", e.target.value)}
                      className="w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] border border-[#141414]/15 focus:border-[#141414] transition-colors"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Service Interest */}
                <div>
                  <label
                    htmlFor="enquiry-serviceInterest"
                    className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                  >
                    Service Interest *
                  </label>
                  <select
                    id="enquiry-serviceInterest"
                    name="serviceInterest"
                    value={formData.serviceInterest}
                    onChange={(e) =>
                      handleChange("serviceInterest", e.target.value)
                    }
                    aria-invalid={Boolean(errors.serviceInterest)}
                    aria-describedby={
                      errors.serviceInterest ? "err-serviceInterest" : undefined
                    }
                    className="w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] border border-[#141414]/15 focus:border-[#141414] transition-colors"
                  >
                    {serviceOptions.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                  {errors.serviceInterest && (
                    <p
                      id="err-serviceInterest"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#C82E14]"
                    >
                      {errors.serviceInterest}
                    </p>
                  )}
                </div>

                {/* Project Brief Message */}
                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[13.5px] font-bold text-[#141414] mb-1.5"
                  >
                    Project Brief & Goals *
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    minLength={10}
                    placeholder="Share the pages, goals, or redesign improvements you want to explore (demo test submission)..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "err-message" : undefined
                    }
                    className={`w-full rounded-2xl bg-white px-4 py-3 text-[15px] text-[#141414] placeholder:text-[#8C877E] border transition-colors resize-y ${
                      errors.message
                        ? "border-[#D9381E]"
                        : "border-[#141414]/15 focus:border-[#141414]"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="err-message"
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#C82E14]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Required Consent Checkbox linking to /privacy */}
                <div className="rounded-2xl bg-white border border-[#141414]/12 p-4">
                  <div className="flex items-start gap-3">
                    <input
                      id="enquiry-consentAccepted"
                      name="consentAccepted"
                      type="checkbox"
                      required
                      checked={formData.consentAccepted}
                      onChange={(e) =>
                        handleChange("consentAccepted", e.target.checked)
                      }
                      aria-invalid={Boolean(errors.consentAccepted)}
                      aria-describedby={
                        errors.consentAccepted
                          ? "err-consentAccepted"
                          : undefined
                      }
                      className="mt-1 h-4 w-4 rounded border-[#141414]/30 text-[#141414] accent-[#141414] shrink-0"
                    />
                    <label
                      htmlFor="enquiry-consentAccepted"
                      className="text-[13.5px] leading-[1.55] text-[#4A4640]"
                    >
                      I understand this is an evaluation demonstration form and
                      agree to the{" "}
                      <Link
                        href="/privacy"
                        className="font-bold text-[#141414] underline underline-offset-4 hover:text-[var(--brand-accent,#FF5A36)]"
                      >
                        {pages.privacyNoticeTitle || "Demo Privacy Notice"}
                      </Link>
                      . Do not submit confidential or sensitive personal data. *
                    </label>
                  </div>
                  {errors.consentAccepted && (
                    <p
                      id="err-consentAccepted"
                      role="alert"
                      className="mt-2 text-[12.5px] font-semibold text-[#C82E14]"
                    >
                      {errors.consentAccepted}
                    </p>
                  )}
                </div>

                {/* Submit CTA & Transparent Zero-Budget Notice */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <RollingPillButton
                    type="submit"
                    label={
                      isSubmitting
                        ? "Saving Demo Enquiry..."
                        : "Submit Demo Enquiry"
                    }
                    variant="accent"
                    disabled={isSubmitting}
                    showTail
                  />
                  <p className="text-[12px] leading-[1.45] text-[#8C877E] sm:max-w-[260px]">
                    Saved directly to Owner Control Panel (
                    <code className="font-mono">/admin</code>). Outbound email
                    is disabled in zero-budget demo mode.
                  </p>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactEnquirySection;
