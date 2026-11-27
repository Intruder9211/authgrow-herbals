"use client";

import React, { useState, useRef } from "react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CustomSelect } from "@/components/ui/CustomSelect";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Product Enquiry",
  "Distributor Enquiry",
  "Business Partnership",
  "Other",
] as const;

interface EnquiryFormProps {
  defaultEnquiryType?: (typeof ENQUIRY_TYPES)[number];
  defaultProduct?: string;
  compact?: boolean;
  productOptions?: { slug: string; name: string; categoryName: string }[];
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  companyName: string;
  enquiryType: string;
  productInterest: string;
  message: string;
  consent: boolean;
  website_url: string; // honeypot
}

export function EnquiryForm({
  defaultEnquiryType = "Product Enquiry",
  defaultProduct = "",
  compact = false,
  productOptions,
}: EnquiryFormProps) {
  const optionsList = productOptions ?? PRODUCTS;
  const formStartedAtRef = useRef<number>(0);

  React.useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    companyName: "",
    enquiryType: defaultEnquiryType,
    productInterest: defaultProduct,
    message: "",
    consent: false,
    website_url: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const validateClient = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      next.phone = "Please enter a valid 7–15 digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.enquiryType) {
      next.enquiryType = "Please select an enquiry type.";
    }
    if (form.message.trim().length < 10) {
      next.message =
        "Please describe your requirement in at least 10 characters.";
    }
    if (!form.consent) {
      next.consent =
        "Please confirm consent so our team can respond to your enquiry.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? Boolean(checked) : value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setServerError(
          data.error || "Unable to submit enquiry. Please check your entries."
        );
        setStatus("error");
        return;
      }

      setReferenceId(data.referenceId);
      setStatus("success");
    } catch {
      setServerError(
        "Network error while submitting your enquiry. Please try again."
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-[12px] border border-[#BAC8BA] bg-[#EDF3EA] p-8 text-left"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 text-[#2E8B57] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#174B35]">
              Enquiry Received
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-[22px] font-bold text-[#202C25]">
              Thank you for contacting Authgrow Herbals
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5E6C62]">
              Your enquiry has been recorded under reference{" "}
              <span className="font-semibold text-[#123D2B]">{referenceId}</span>
              . Our veterinary and corporate support team will review your
              request and get in touch shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setForm({
                  fullName: "",
                  phone: "",
                  email: "",
                  companyName: "",
                  enquiryType: defaultEnquiryType,
                  productInterest: defaultProduct,
                  message: "",
                  consent: false,
                  website_url: "",
                });
                formStartedAtRef.current = Date.now();
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-[7px] border border-[#123D2B] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-colors"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-[6px] border bg-white px-3.5 py-2.5 text-[15px] text-[#202C25] placeholder:text-[#879188] transition-colors focus:border-[#36945D] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "space-y-4" : "space-y-5"}
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave this field empty</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_url}
          onChange={handleChange}
        />
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[8px] border border-[#C94C4C]/40 bg-[#C94C4C]/8 p-3.5 text-[14px] text-[#8F2828]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#C94C4C]" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="fullName"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Full Name <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            className={`${inputBase} ${
              errors.fullName ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Phone Number <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBase} ${
              errors.phone ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="email"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Email Address <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            className={`${inputBase} ${
              errors.email ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Company / Business Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Dairy farm, clinic, or firm name"
            value={form.companyName}
            onChange={handleChange}
            className={`${inputBase} border-[#D6DED5]`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="enquiryType"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Enquiry Type <span className="text-[#C94C4C]">*</span>
          </label>
          <CustomSelect
            id="enquiryType"
            value={form.enquiryType}
            error={Boolean(errors.enquiryType)}
            searchable={false}
            onChange={(val) => {
              setForm((prev) => ({ ...prev, enquiryType: val }));
              if (errors.enquiryType) {
                setErrors((prev) => {
                  const copy = { ...prev };
                  delete copy.enquiryType;
                  return copy;
                });
              }
            }}
            options={ENQUIRY_TYPES.map((type) => ({
              value: type,
              label: type,
            }))}
          />
          {errors.enquiryType && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">
              {errors.enquiryType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="productInterest"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Product of Interest
          </label>
          <CustomSelect
            id="productInterest"
            value={form.productInterest}
            searchable
            placeholder="General Portfolio / Not Specific"
            onChange={(val) =>
              setForm((prev) => ({ ...prev, productInterest: val }))
            }
            options={[
              {
                value: "",
                label: "General Portfolio / Not Specific",
                group: "General",
              },
              ...optionsList.map((product) => ({
                value: product.name,
                label: product.name,
                group: product.categoryName,
                badge: product.categoryName.split(" ")[0],
              })),
            ]}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
        >
          Message <span className="text-[#C94C4C]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 4}
          required
          placeholder="Tell us about your livestock requirements, product documentation request, or business inquiry..."
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          className={`${inputBase} resize-y ${
            errors.message ? "border-[#C94C4C]" : "border-[#D6DED5]"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={handleChange}
            className="mt-1 h-4 w-4 rounded border-[#BAC8BA] text-[#36945D] focus:ring-[#36945D]"
          />
          <span className="text-[13px] leading-[1.5] text-[#5E6C62]">
            I consent to Authgrow Herbals using these contact details solely to
            respond to my enquiry in accordance with the{" "}
            <a
              href="/privacy-policy"
              className="underline text-[#123D2B] hover:text-[#36945D]"
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#174B35] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Send Corporate Enquiry
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
