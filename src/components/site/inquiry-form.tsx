"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitInquiry } from "@/lib/actions/inquiry";
import { inquirySchema, type InquiryFormValues } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function InquiryForm({
  tone = "dark",
  source = "homepage",
  propertySlug,
  propertyTitle,
  defaultMessage = "",
}: {
  tone?: "dark" | "light";
  source?: "homepage" | "property" | "contact";
  propertySlug?: string;
  propertyTitle?: string;
  defaultMessage?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: defaultMessage,
      consent: false,
    },
  });

  useEffect(() => {
    if (!submitted) return;
    successRef.current?.focus();
  }, [submitted]);

  const onSubmit = async (values: InquiryFormValues) => {
    setServerError(null);
    const result = await submitInquiry({
      ...values,
      propertySlug,
      source,
    });

    if (!result.ok) {
      setServerError(result.error);
      toast.error(result.error);
      return;
    }

    setSubmittedName(values.name.split(" ")[0] ?? values.name);
    setSubmitted(true);
    reset();
    toast.success("Your enquiry has been received.");
  };

  if (submitted) {
    return (
      <div
        ref={successRef}
        role="status"
        tabIndex={-1}
        className={cn(
          "flex min-h-[26rem] flex-col items-center justify-center border p-8 text-center",
          tone === "dark" ? "border-ivory/18 text-ivory" : "border-navy/12 text-navy",
        )}
      >
        <span
          className={cn(
            "inline-flex size-12 items-center justify-center rounded-full border",
            tone === "dark" ? "border-gold/40 text-gold" : "border-gold-deep/40 text-gold-deep",
          )}
        >
          <Check className="size-5" />
        </span>
        <h3 className="mt-6 font-serif text-3xl tracking-[-0.01em]">
          Thank you{submittedName ? `, ${submittedName}` : ""}.
        </h3>
        <p
          className={cn(
            "mt-4 max-w-sm text-sm leading-relaxed",
            tone === "dark" ? "text-ivory/60" : "text-navy/70",
          )}
        >
          Your enquiry has been received. A member of the Qamar team will be in touch directly to
          discuss dates, the residence and the next steps.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className={cn(
            "mt-8 border-b pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] transition-colors",
            tone === "dark"
              ? "border-gold/40 text-gold hover:border-gold hover:text-ivory"
              : "border-gold-deep/40 text-gold-deep hover:border-gold-deep hover:text-navy",
          )}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const labelClass = cn(
    "text-[0.58rem] font-semibold uppercase tracking-[0.18em]",
    tone === "dark" ? "text-ivory/55" : "text-navy/70",
  );
  const fieldClass = cn(
    "h-11 w-full rounded-none border-0 border-b bg-transparent px-0 text-base outline-none transition-colors focus-visible:ring-0 sm:text-sm",
    tone === "dark"
      ? "border-ivory/18 text-ivory placeholder:text-ivory/55 focus-visible:border-gold"
      : "border-navy/18 text-navy placeholder:text-navy/70 focus-visible:border-gold-deep",
  );
  const errorClass = cn("text-[0.62rem]", tone === "dark" ? "text-[#e6a596]" : "text-[#9c3d2e]");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {propertyTitle ? (
        <div
          className={cn(
            "border px-4 py-3 text-xs leading-relaxed",
            tone === "dark" ? "border-ivory/15 text-ivory/55" : "border-navy/12 text-navy/70",
          )}
        >
          Enquiring about <span className={tone === "dark" ? "text-ivory" : "text-navy"}>{propertyTitle}</span>
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={labelClass}>
            Name
          </label>
          <input
            id="inquiry-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(fieldClass, "mt-2")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "inquiry-name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="inquiry-name-error" role="alert" className={cn(errorClass, "mt-2")}>
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inquiry-email" className={labelClass}>
            Email
          </label>
          <input
            id="inquiry-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            placeholder="you@example.com"
            className={cn(fieldClass, "mt-2")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "inquiry-email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="inquiry-email-error" role="alert" className={cn(errorClass, "mt-2")}>
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-phone" className={labelClass}>
          Phone <span className="font-normal normal-case tracking-normal">(optional)</span>
        </label>
        <input
          id="inquiry-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+971"
          className={cn(fieldClass, "mt-2")}
          {...register("phone")}
        />
      </div>

      <div>
        <label htmlFor="inquiry-message" className={labelClass}>
          Your stay
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          placeholder="Dates, number of guests, the area you have in mind — anything that helps us advise."
          className={cn(fieldClass, "mt-2 min-h-28 resize-y py-3")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="inquiry-message-error" role="alert" className={cn(errorClass, "mt-2")}>
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          className="mt-0.5 size-4 shrink-0 accent-[#b99a65]"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "inquiry-consent-error" : undefined}
          {...register("consent")}
        />
        <span
          className={cn(
            "text-[0.68rem] leading-relaxed",
            tone === "dark" ? "text-ivory/55" : "text-navy/70",
          )}
        >
          I agree to be contacted about this enquiry. My details are used only to respond to this
          request.
        </span>
      </label>
      {errors.consent ? (
        <p id="inquiry-consent-error" role="alert" className={errorClass}>
          {errors.consent.message}
        </p>
      ) : null}

      {serverError ? (
        <p role="alert" className={cn("border px-4 py-3 text-xs", tone === "dark" ? "border-[#e6a596]/30 text-[#e6a596]" : "border-[#9c3d2e]/25 text-[#9c3d2e]")}>
          {serverError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "inline-flex h-12 w-full items-center justify-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-60",
          tone === "dark"
            ? "bg-gold text-navy-deep hover:bg-ivory"
            : "bg-navy text-ivory hover:bg-gold-deep",
        )}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send enquiry
            <ArrowRight className="size-4" />
          </>
        )}
      </button>

      <p
        className={cn(
          "text-[0.62rem] leading-relaxed",
          tone === "dark" ? "text-ivory/55" : "text-navy/70",
        )}
      >
        No booking or payment is taken on this website. We reply directly with availability and
        terms.
      </p>
    </form>
  );
}
