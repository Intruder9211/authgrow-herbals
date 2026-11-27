"use client";

import React, { useState, useRef } from "react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";

const BUSINESS_TYPES = [
  "Veterinary Distributor / Stockist",
  "Agricultural & Feed Retailer",
  "Veterinary Pharmacy / Medical Store",
  "Wholesale Animal Nutrition Trader",
  "Commercial Dairy / Poultry Integrator",
  "Other",
] as const;

interface DistributorFormState {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  businessType: string;
  message: string;
  consent: boolean;
  website_url: string;
}

export function DistributorForm() {
  const formStartedAtRef = useRef<number>(0);

  React.useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const [form, setForm] = useState<DistributorFormState>({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    businessType: BUSINESS_TYPES[0],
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
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (form.businessName.trim().length < 2)
      next.businessName = "Please enter your business or firm name.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15)
      next.phone = "Please enter a valid 7–15 digit phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.city.trim().length < 2) next.city = "Please enter your city.";
    if (form.state.trim().length < 2) next.state = "Please enter your state.";
    if (!form.businessType)
      next.businessType = "Please select your business type.";
    if (form.message.trim().length < 10)
      next.message =
        "Please include brief information on your market coverage (min. 10 characters).";
    if (!form.consent)
      next.consent =
        "Please confirm consent to submit your distribution partnership enquiry.";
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
      const res = await fetch("/api/distributor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formStartedAt: formStartedAtRef.current,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(
          data.error || "Unable to submit enquiry. Please verify all fields."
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
        className="rounded-[12px] border border-[#BAC8BA] bg-[#EDF3EA] p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 text-[#2E8B57] shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#174B35]">
              Partnership Application Recorded
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-[22px] font-bold text-[#202C25]">
              Distributor Enquiry Received
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5E6C62]">
              Your enquiry reference is{" "}
              <span className="font-semibold text-[#123D2B]">{referenceId}</span>
              . Our business team will review your regional profile and follow
              up regarding product availability and trade terms.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setForm({
                  name: "",
                  businessName: "",
                  phone: "",
                  email: "",
                  city: "",
                  state: "",
                  businessType: BUSINESS_TYPES[0],
                  message: "",
                  consent: false,
                  website_url: "",
                });
                formStartedAtRef.current = Date.now();
              }}
              className="mt-6 inline-flex items-center rounded-[7px] border border-[#123D2B] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#123D2B] hover:bg-[#123D2B] hover:text-white transition-colors"
            >
              Submit Another Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-[6px] border bg-white px-3.5 py-2.5 text-[15px] text-[#202C25] placeholder:text-[#879188] transition-colors focus:border-[#36945D] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="dist_website_url">Leave empty</label>
        <input
          id="dist_website_url"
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
            htmlFor="dist-name"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Name <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-name"
            name="name"
            type="text"
            required
            placeholder="Applicant full name"
            value={form.name}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.name ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="dist-businessName"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Business Name <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-businessName"
            name="businessName"
            type="text"
            required
            placeholder="Registered firm / agency name"
            value={form.businessName}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.businessName ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.businessName && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">
              {errors.businessName}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="dist-phone"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Phone <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 XXXXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.phone ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="dist-email"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Email <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-email"
            name="email"
            type="email"
            required
            placeholder="business@company.com"
            value={form.email}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.email ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="dist-city"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            City <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-city"
            name="city"
            type="text"
            required
            placeholder="City / District"
            value={form.city}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.city ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.city && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.city}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="dist-state"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            State <span className="text-[#C94C4C]">*</span>
          </label>
          <input
            id="dist-state"
            name="state"
            type="text"
            required
            placeholder="State / Region"
            value={form.state}
            onChange={handleChange}
            className={`${inputBase} ${
              errors.state ? "border-[#C94C4C]" : "border-[#D6DED5]"
            }`}
          />
          {errors.state && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.state}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="dist-businessType"
            className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
          >
            Business Type <span className="text-[#C94C4C]">*</span>
          </label>
          <CustomSelect
            id="dist-businessType"
            value={form.businessType}
            error={Boolean(errors.businessType)}
            searchable={false}
            onChange={(val) => {
              setForm((prev) => ({ ...prev, businessType: val }));
              if (errors.businessType) {
                setErrors((prev) => {
                  const copy = { ...prev };
                  delete copy.businessType;
                  return copy;
                });
              }
            }}
            options={BUSINESS_TYPES.map((t) => ({ value: t, label: t }))}
          />
          {errors.businessType && (
            <p className="mt-1 text-[12.5px] text-[#C94C4C]">
              {errors.businessType}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="dist-message"
          className="block text-[13px] font-semibold text-[#202C25] mb-1.5"
        >
          Message <span className="text-[#C94C4C]">*</span>
        </label>
        <textarea
          id="dist-message"
          name="message"
          rows={4}
          required
          placeholder="Describe your current distribution network, target animal segments (dairy/poultry), and areas covered..."
          value={form.message}
          onChange={handleChange}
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
            I confirm that the business details submitted are accurate and
            consent to Authgrow Herbals contacting me regarding partnership
            enquiries.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-[12.5px] text-[#C94C4C]">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[7px] bg-[#36945D] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#174B35] disabled:opacity-60 transition-colors"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Distributor Enquiry
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
