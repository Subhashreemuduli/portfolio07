"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconBadge } from "@/components/ui/IconBadge";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import {
  hasContactErrors,
  validateContact,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/contact";
import { profile } from "@/data/profile";
import { contactContent } from "@/data/site";
import { useToastStore } from "@/store/useToastStore";

const emptyForm: ContactFormValues = {
  name: "",
  email: "",
  message: "",
  company: "",
};

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fall back to a temporary field when the Clipboard API is blocked.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!copied) {
    throw new Error("copy failed");
  }
}

function ContactCard({
  icon,
  label,
  value,
  href,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <IconBadge>{icon}</IconBadge>
      <span className="min-w-0">
        <MetaLabel as="span" className="block">
          {label}
        </MetaLabel>
        <span className="mt-1 block text-sm break-words text-foreground">{value}</span>
      </span>
    </>
  );

  const className =
    "hover-lift flex min-h-11 w-full items-center gap-4 text-left transition-transform duration-200";

  if (onClick) {
    return (
      <GlassCard className="p-4">
        <button type="button" className={className} onClick={onClick}>
          {content}
        </button>
      </GlassCard>
    );
  }

  if (href) {
    const external = href.startsWith("http");

    return (
      <GlassCard className="p-4">
        <a
          href={href}
          className={className}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {content}
        </a>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-4">
      <div className="flex items-center gap-4">{content}</div>
    </GlassCard>
  );
}

function ContactForm() {
  const showToast = useToastStore((state) => state.showToast);
  const [values, setValues] = useState<ContactFormValues>(emptyForm);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const updateField = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    if (field !== "company" && errors[field as ContactField]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (hasContactErrors(nextErrors)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        errors?: ContactFieldErrors;
      };

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }

        const message =
          result.error ?? "Unable to send your message. Please try again.";
        setFormError(message);
        showToast(message, "error");
        return;
      }

      setIsSuccess(true);
      setValues(emptyForm);
      showToast(contactContent.successToast, "success");
    } catch {
      const message = "Unable to send your message. Please try again.";
      setFormError(message);
      showToast(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlassCard className="h-full">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <m.div
            key="success"
            className="flex min-h-[22rem] flex-col items-center justify-center text-center"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          >
            <m.span
              className="inline-flex size-14 items-center justify-center rounded-full bg-success/15 text-success"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <CheckCircle2 className="size-7" />
            </m.span>
            <h3 className="mt-5 font-heading text-xl font-semibold tracking-tight">
              {contactContent.successTitle}
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              {contactContent.successMessage}
            </p>
            <Button
              variant="outline"
              className="mt-6"
              onClick={() => setIsSuccess(false)}
            >
              {contactContent.sendAnother}
            </Button>
          </m.div>
        ) : (
          <m.form
            key="form"
            className="relative space-y-4"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <div className="hp-field" aria-hidden="true" inert>
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={values.company}
                onChange={(event) => updateField("company", event.target.value)}
              />
            </div>

            <FormField
              id="contact-name"
              label={contactContent.fields.name}
              name="name"
              type="text"
              inputMode="text"
              autoComplete="name"
              value={values.name}
              error={errors.name}
              disabled={isSubmitting}
              onChange={(event) => updateField("name", event.target.value)}
            />

            <FormField
              id="contact-email"
              label={contactContent.fields.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={values.email}
              error={errors.email}
              disabled={isSubmitting}
              onChange={(event) => updateField("email", event.target.value)}
            />

            <FormField
              as="textarea"
              id="contact-message"
              label={contactContent.fields.message}
              name="message"
              inputMode="text"
              rows={5}
              value={values.message}
              error={errors.message}
              disabled={isSubmitting}
              onChange={(event) => updateField("message", event.target.value)}
            />

            {formError ? (
              <p className="text-sm text-danger" role="alert">
                {formError}
              </p>
            ) : null}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  {contactContent.sending}
                </>
              ) : (
                <>
                  <Send className="size-4" />
                  {contactContent.send}
                </>
              )}
            </Button>
          </m.form>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export function Contact() {
  const showToast = useToastStore((state) => state.showToast);

  const copyEmail = async () => {
    try {
      await copyText(profile.email);
      showToast(contactContent.copied);
    } catch {
      showToast(contactContent.copyFailed, "error");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow={contactContent.eyebrow}
      title={contactContent.title}
      subtitle={contactContent.subtitle}
    >
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4">
          <Reveal>
            <ContactCard
              icon={<Mail className="size-4" />}
              label={contactContent.cards.email}
              value={profile.email}
              onClick={copyEmail}
            />
          </Reveal>
          <Reveal delay={0.05}>
            <ContactCard
              icon={<Phone className="size-4" />}
              label={contactContent.cards.phone}
              value={profile.phone}
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactCard
              icon={<LinkedinIcon className="size-4" />}
              label={contactContent.cards.linkedin}
              value={contactContent.cards.linkedinValue}
              href={profile.linkedin}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <ContactCard
              icon={<GithubIcon className="size-4" />}
              label={contactContent.cards.github}
              value={contactContent.cards.githubValue}
              href={profile.github}
            />
          </Reveal>
          <Reveal delay={0.2}>
            <ContactCard
              icon={<MapPin className="size-4" />}
              label={contactContent.cards.location}
              value={profile.location}
            />
          </Reveal>
          <p className="flex items-center gap-2 px-1 text-xs text-muted">
            <Copy className="size-3.5" />
            {contactContent.copyHint}
          </p>
        </div>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="cta-banner relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="cta-banner-glow" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <MetaLabel tone="accent">{contactContent.ctaEyebrow}</MetaLabel>
              <h3 className="mt-3 font-heading text-[clamp(1.35rem,3vw,1.875rem)] font-semibold tracking-tight break-words">
                {contactContent.ctaTitle}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                {contactContent.ctaSubtitle}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <Button href={`mailto:${profile.email}`} className="w-full sm:w-auto">
                <Mail className="size-4" />
                {contactContent.ctaPrimary}
              </Button>
              <Button href="#contact-name" variant="outline" className="w-full sm:w-auto">
                {contactContent.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
