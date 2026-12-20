"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  FIELD_LIMITS,
  formatFileSize,
  INDUSTRY_TYPES,
  MAX_LOGO_SIZE_BYTES,
  OTHER_INDUSTRY_OPTION,
  PRICING_PLANS,
  resolvePricingPlan,
  validateDemoFields,
  validateLogoMetadata,
  type DemoFieldErrors,
  type DemoFieldName,
  type DemoFormValues,
} from "@/lib/demo-validation";

interface RequestPlatformFormProps {
  initialPlan?: string;
}

interface PlatformSubmissionSummary {
  referenceId: string;
  message: string;
  businessName: string;
  ownerName: string;
  personalContact: string;
  personalEmail: string;
  industry: string;
  locationAddress: string;
  businessContact: string;
  businessEmail: string;
  selectedPlan?: string;
  logoName?: string;
  logoSize?: number;
}

const initialValues: DemoFormValues = {
  businessName: "",
  ownerName: "",
  personalContact: "",
  personalEmail: "",
  industryType: INDUSTRY_TYPES[0],
  customIndustry: "",
  selectedPlan: "",
  locationAddress: "",
  businessContact: "",
  businessEmail: "",
};

export function RequestPlatformForm({ initialPlan }: RequestPlatformFormProps) {
  const [values, setValues] = useState<DemoFormValues>(() => ({
    ...initialValues,
    selectedPlan: resolvePricingPlan(initialPlan),
  }));
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [errors, setErrors] = useState<DemoFieldErrors>({});
  const [formBannerError, setFormBannerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] =
    useState<PlatformSubmissionSummary | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (logoPreviewUrl) {
        URL.revokeObjectURL(logoPreviewUrl);
      }
    };
  }, [logoPreviewUrl]);

  const clearFieldError = (field: DemoFieldName) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFieldChange = (field: keyof DemoFormValues, value: string) => {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "industryType" && value !== OTHER_INDUSTRY_OPTION) {
        next.customIndustry = "";
      }
      return next;
    });
    clearFieldError(field);
    if (field === "industryType" && value !== OTHER_INDUSTRY_OPTION) {
      clearFieldError("customIndustry");
    }
    if (formBannerError) setFormBannerError(null);
  };

  const handleLogoSelection = (file: File | null) => {
    if (!file) return;

    const logoError = validateLogoMetadata({
      name: file.name,
      size: file.size,
      type: file.type,
    });

    if (logoError) {
      setErrors((prev) => ({ ...prev, businessLogo: logoError }));
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      return;
    }

    if (logoPreviewUrl) {
      URL.revokeObjectURL(logoPreviewUrl);
    }

    const preview = URL.createObjectURL(file);
    setLogoFile(file);
    setLogoPreviewUrl(preview);
    clearFieldError("businessLogo");
    if (formBannerError) setFormBannerError(null);
  };

  const handleRemoveLogo = () => {
    if (logoPreviewUrl) {
      URL.revokeObjectURL(logoPreviewUrl);
    }
    setLogoFile(null);
    setLogoPreviewUrl(null);
    clearFieldError("businessLogo");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    handleLogoSelection(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] ?? null;
    handleLogoSelection(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormBannerError(null);

    // 1. Run full client-side validation first
    const fieldErrors = validateDemoFields(values);
    if (logoFile) {
      const logoError = validateLogoMetadata({
        name: logoFile.name,
        size: logoFile.size,
        type: logoFile.type,
      });
      if (logoError) fieldErrors.businessLogo = logoError;
    }

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      setFormBannerError("Please fix the highlighted fields below.");
      const firstErrorField = Object.keys(fieldErrors)[0];
      const targetEl = document.getElementById(`field-${firstErrorField}`);
      targetEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      targetEl?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("businessName", values.businessName.trim());
      formData.append("ownerName", values.ownerName.trim());
      formData.append("personalContact", values.personalContact.trim());
      formData.append("personalEmail", values.personalEmail.trim());
      formData.append("industryType", values.industryType);
      formData.append(
        "customIndustry",
        values.industryType === OTHER_INDUSTRY_OPTION
          ? values.customIndustry.trim()
          : ""
      );
      formData.append("locationAddress", values.locationAddress.trim());
      formData.append("businessContact", values.businessContact.trim());
      formData.append("businessEmail", values.businessEmail.trim());
      if (values.selectedPlan) {
        formData.append("selectedPlan", values.selectedPlan);
      }
      if (logoFile) {
        formData.append("businessLogo", logoFile);
      }

      const response = await fetch("/api/request-platform", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setErrors(data.fieldErrors as DemoFieldErrors);
        }
        setFormBannerError(
          data?.message ||
            "Could not process your request right now. Please verify your details and try again."
        );
        return;
      }

      setSubmittedData({
        referenceId: data.referenceId,
        message: data.message,
        businessName: data.summary.businessName,
        ownerName: data.summary.ownerName,
        personalContact: data.summary.personalContact,
        personalEmail: data.summary.personalEmail,
        industry: data.summary.industry,
        locationAddress: data.summary.locationAddress,
        businessContact: data.summary.businessContact,
        businessEmail: data.summary.businessEmail,
        selectedPlan: data.summary.selectedPlan,
        logoName: data.summary.logo?.name,
        logoSize: data.summary.logo?.size,
      });
    } catch {
      setFormBannerError(
        "Network connection interrupted. Please check your internet and try submitting again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues({
      ...initialValues,
      selectedPlan: resolvePricingPlan(initialPlan),
    });
    handleRemoveLogo();
    setErrors({});
    setFormBannerError(null);
  };

  const inputBaseClass =
    "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy outline-none transition placeholder:text-navy/40 focus:ring-2";
  const inputValidClass =
    "border-navy/15 focus:border-honey focus:ring-honey/30";
  const inputErrorClass =
    "border-red-500 bg-red-50/30 focus:border-red-500 focus:ring-red-200";

  if (submittedData) {
    return (
      <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-dashboard">
        <div className="h-2 w-full bg-gradient-to-r from-navy via-honey to-navy" />
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-honey/25 text-navy">
              <CheckCircle2 className="h-9 w-9 text-honey-dark" />
            </div>
            <span className="mt-4 rounded-full bg-light-grey px-3.5 py-1 font-heading text-xs font-bold tracking-wider text-navy">
              REFERENCE: {submittedData.referenceId}
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Platform Request Submitted!
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-navy/75">
              {submittedData.message}
            </p>
          </div>

          {/* Submitted Details Summary */}
          <div className="mt-7 rounded-2xl border border-navy/10 bg-light-grey/40 p-5">
            <div className="flex flex-wrap items-center gap-4 border-b border-navy/10 pb-4">
              {logoPreviewUrl ? (
                <img
                  src={logoPreviewUrl}
                  alt={`${submittedData.businessName} logo`}
                  className="h-14 w-14 rounded-xl border border-navy/10 bg-white object-contain p-1.5 shadow-sm"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-honey">
                  <Building2 className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-heading text-base font-extrabold text-navy">
                  {submittedData.businessName}
                </p>
                <p className="text-xs font-medium text-honey-dark">
                  {submittedData.industry}
                  {submittedData.selectedPlan
                    ? ` • ${submittedData.selectedPlan} Plan`
                    : ""}
                </p>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold uppercase tracking-wide text-navy/55">
                  Owner Name
                </dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {submittedData.ownerName}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide text-navy/55">
                  Personal Contact
                </dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {submittedData.personalContact} • {submittedData.personalEmail}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide text-navy/55">
                  Business Contact
                </dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {submittedData.businessContact} • {submittedData.businessEmail}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide text-navy/55">
                  Location Address
                </dt>
                <dd className="mt-0.5 font-medium text-navy">
                  {submittedData.locationAddress}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 font-heading text-sm font-bold text-white shadow-sm transition hover:bg-navy-light"
            >
              <ArrowLeft className="h-4 w-4 text-honey" />
              <span>Back to Home</span>
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white px-6 py-3 font-heading text-sm font-bold text-navy transition hover:bg-light-grey"
            >
              <span>Submit Another Request</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isOtherIndustry = values.industryType === OTHER_INDUSTRY_OPTION;

  return (
    <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-dashboard">
      <div className="h-2 w-full bg-gradient-to-r from-navy via-honey to-navy" />

      <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-grey pb-4">
          <div>
            <h2 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
              Business &amp; Owner Details
            </h2>
            <p className="mt-0.5 text-xs text-navy/65">
              Fields marked with <span className="font-bold text-red-500">*</span> are required.
            </p>
          </div>
          {values.selectedPlan && (
            <span className="rounded-full bg-honey/30 px-3 py-1 font-heading text-xs font-bold text-navy">
              Selected: {values.selectedPlan} Plan
            </span>
          )}
        </div>

        {/* Form-Level Alert Banner */}
        {formBannerError && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{formBannerError}</span>
          </div>
        )}

        <div className="mt-6 space-y-5">
          {/* 1. Distribution / Business Name */}
          <div>
            <label
              htmlFor="field-businessName"
              className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy/80"
            >
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-honey-dark" />
                Distribution / Business Name <span className="text-red-500">*</span>
              </span>
              <span className="font-normal normal-case text-navy/45">
                {values.businessName.length}/{FIELD_LIMITS.businessName.max}
              </span>
            </label>
            <input
              id="field-businessName"
              name="businessName"
              type="text"
              required
              maxLength={FIELD_LIMITS.businessName.max}
              value={values.businessName}
              onChange={(e) => handleFieldChange("businessName", e.target.value)}
              placeholder="e.g., Ceylon Trade Distributors (Pvt) Ltd"
              aria-invalid={Boolean(errors.businessName)}
              className={cn(
                inputBaseClass,
                errors.businessName ? inputErrorClass : inputValidClass
              )}
            />
            {errors.businessName && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.businessName}
              </p>
            )}
          </div>

          {/* 2. Owner Name */}
          <div>
            <label
              htmlFor="field-ownerName"
              className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy/80"
            >
              <span className="flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-honey-dark" />
                Owner Name <span className="text-red-500">*</span>
              </span>
              <span className="font-normal normal-case text-navy/45">
                {values.ownerName.length}/{FIELD_LIMITS.ownerName.max}
              </span>
            </label>
            <input
              id="field-ownerName"
              name="ownerName"
              type="text"
              required
              maxLength={FIELD_LIMITS.ownerName.max}
              value={values.ownerName}
              onChange={(e) => handleFieldChange("ownerName", e.target.value)}
              placeholder="e.g., Kasun Perera"
              aria-invalid={Boolean(errors.ownerName)}
              className={cn(
                inputBaseClass,
                errors.ownerName ? inputErrorClass : inputValidClass
              )}
            />
            {errors.ownerName && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.ownerName}
              </p>
            )}
          </div>

          {/* 3 & 4. Personal Contact No + Personal Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="field-personalContact"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy/80"
              >
                <Phone className="h-3.5 w-3.5 text-honey-dark" />
                Personal Contact No <span className="text-red-500">*</span>
              </label>
              <input
                id="field-personalContact"
                name="personalContact"
                type="tel"
                required
                maxLength={FIELD_LIMITS.phone.maxLength}
                value={values.personalContact}
                onChange={(e) =>
                  handleFieldChange("personalContact", e.target.value)
                }
                placeholder="+94 77 123 4567"
                aria-invalid={Boolean(errors.personalContact)}
                className={cn(
                  inputBaseClass,
                  errors.personalContact ? inputErrorClass : inputValidClass
                )}
              />
              {errors.personalContact && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.personalContact}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="field-personalEmail"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy/80"
              >
                <Mail className="h-3.5 w-3.5 text-honey-dark" />
                Personal Email <span className="text-red-500">*</span>
              </label>
              <input
                id="field-personalEmail"
                name="personalEmail"
                type="email"
                required
                maxLength={FIELD_LIMITS.email.max}
                value={values.personalEmail}
                onChange={(e) =>
                  handleFieldChange("personalEmail", e.target.value)
                }
                placeholder="kasun@gmail.com"
                aria-invalid={Boolean(errors.personalEmail)}
                className={cn(
                  inputBaseClass,
                  errors.personalEmail ? inputErrorClass : inputValidClass
                )}
              />
              {errors.personalEmail && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.personalEmail}
                </p>
              )}
            </div>
          </div>

          {/* 5. Business Logo (Image Input — Strictly < 1 MB) */}
          <div>
            <label
              htmlFor="field-businessLogo"
              className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-navy/80"
            >
              <span className="flex items-center gap-1.5">
                <ImagePlus className="h-3.5 w-3.5 text-honey-dark" />
                Business Logo
              </span>
              <span className="rounded-full bg-light-grey px-2.5 py-0.5 text-[10px] font-semibold normal-case text-navy/70">
                Optional • PNG, JPG, WEBP, SVG • Strictly under 1 MB
              </span>
            </label>

            <input
              ref={fileInputRef}
              id="field-businessLogo"
              name="businessLogo"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileInputChange}
              className="sr-only"
            />

            {logoFile && logoPreviewUrl ? (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-navy/15 bg-light-grey/40 p-3.5">
                <div className="flex min-w-0 items-center gap-3.5">
                  <img
                    src={logoPreviewUrl}
                    alt="Business logo preview"
                    className="h-14 w-14 shrink-0 rounded-xl border border-navy/10 bg-white object-contain p-1 shadow-sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-xs font-bold text-navy sm:text-sm">
                      {logoFile.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-700">
                      {formatFileSize(logoFile.size)} • Ready to upload
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-navy/15 bg-white px-3 py-1.5 font-heading text-xs font-bold text-navy transition hover:bg-light-grey"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    aria-label="Remove uploaded logo"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={cn(
                  "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition",
                  errors.businessLogo
                    ? "border-red-400 bg-red-50/40"
                    : isDragging
                      ? "border-honey bg-honey/10"
                      : "border-navy/20 bg-light-grey/30 hover:border-honey hover:bg-light-grey/50"
                )}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy shadow-sm">
                  <ImagePlus className="h-5 w-5 text-honey-dark" />
                </div>
                <p className="mt-2.5 font-heading text-xs font-bold text-navy sm:text-sm">
                  Click to upload or drag &amp; drop your business logo
                </p>
                <p className="mt-1 text-[11px] text-navy/60">
                  Max size: under {Math.round(MAX_LOGO_SIZE_BYTES / (1024 * 1024))} MB (PNG, JPG, WEBP, SVG)
                </p>
              </div>
            )}

            {errors.businessLogo && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.businessLogo}
              </p>
            )}
          </div>

          {/* 6. Industry Type (+ Conditional Custom Business Type) */}
          <div className="space-y-3">
            <div>
              <label
                htmlFor="field-industryType"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy/80"
              >
                Industry Type <span className="text-red-500">*</span>
              </label>
              <select
                id="field-industryType"
                name="industryType"
                required
                value={values.industryType}
                onChange={(e) =>
                  handleFieldChange("industryType", e.target.value)
                }
                aria-invalid={Boolean(errors.industryType)}
                className={cn(
                  inputBaseClass,
                  errors.industryType ? inputErrorClass : inputValidClass
                )}
              >
                {INDUSTRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.industryType && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.industryType}
                </p>
              )}
            </div>

            {/* Revealed only when "Other Wholesale Business" is selected */}
            {isOtherIndustry && (
              <div className="rounded-2xl border border-honey/60 bg-honey/10 p-4">
                <label
                  htmlFor="field-customIndustry"
                  className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy"
                >
                  <span>
                    Specify Your Business Type{" "}
                    <span className="text-red-500">*</span>
                  </span>
                  <span className="font-normal normal-case text-navy/55">
                    {values.customIndustry.length}/
                    {FIELD_LIMITS.customIndustry.max}
                  </span>
                </label>
                <input
                  id="field-customIndustry"
                  name="customIndustry"
                  type="text"
                  required
                  maxLength={FIELD_LIMITS.customIndustry.max}
                  value={values.customIndustry}
                  onChange={(e) =>
                    handleFieldChange("customIndustry", e.target.value)
                  }
                  placeholder="e.g., Stationery & Packaging Wholesale"
                  aria-invalid={Boolean(errors.customIndustry)}
                  className={cn(
                    inputBaseClass,
                    errors.customIndustry ? inputErrorClass : inputValidClass
                  )}
                />
                {errors.customIndustry && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.customIndustry}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* 7. Selected Pricing Plan */}
          <div>
            <label
              htmlFor="field-selectedPlan"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy/80"
            >
              <Sparkles className="h-3.5 w-3.5 text-honey-dark" />
              Selected Pricing Plan
            </label>
            <select
              id="field-selectedPlan"
              name="selectedPlan"
              value={values.selectedPlan}
              onChange={(e) =>
                handleFieldChange("selectedPlan", e.target.value)
              }
              aria-invalid={Boolean(errors.selectedPlan)}
              className={cn(
                inputBaseClass,
                errors.selectedPlan ? inputErrorClass : inputValidClass
              )}
            >
              <option value="">Select a pricing plan (Optional)</option>
              {PRICING_PLANS.map((plan) => (
                <option key={plan.value} value={plan.value}>
                  {plan.label}
                </option>
              ))}
            </select>
            {errors.selectedPlan && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.selectedPlan}
              </p>
            )}
          </div>

          {/* 8. Location Address */}
          <div>
            <label
              htmlFor="field-locationAddress"
              className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy/80"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-honey-dark" />
                Location Address <span className="text-red-500">*</span>
              </span>
              <span className="font-normal normal-case text-navy/45">
                {values.locationAddress.length}/
                {FIELD_LIMITS.locationAddress.max}
              </span>
            </label>
            <textarea
              id="field-locationAddress"
              name="locationAddress"
              rows={3}
              required
              maxLength={FIELD_LIMITS.locationAddress.max}
              value={values.locationAddress}
              onChange={(e) =>
                handleFieldChange("locationAddress", e.target.value)
              }
              placeholder="No. 45, Main Street, Pettah, Colombo 11"
              aria-invalid={Boolean(errors.locationAddress)}
              className={cn(
                inputBaseClass,
                "resize-none",
                errors.locationAddress ? inputErrorClass : inputValidClass
              )}
            />
            {errors.locationAddress && (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.locationAddress}
              </p>
            )}
          </div>

          {/* 8 & 9. Business Contact No + Business Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="field-businessContact"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy/80"
              >
                <Phone className="h-3.5 w-3.5 text-honey-dark" />
                Business Contact No <span className="text-red-500">*</span>
              </label>
              <input
                id="field-businessContact"
                name="businessContact"
                type="tel"
                required
                maxLength={FIELD_LIMITS.phone.maxLength}
                value={values.businessContact}
                onChange={(e) =>
                  handleFieldChange("businessContact", e.target.value)
                }
                placeholder="+94 11 234 5678"
                aria-invalid={Boolean(errors.businessContact)}
                className={cn(
                  inputBaseClass,
                  errors.businessContact ? inputErrorClass : inputValidClass
                )}
              />
              {errors.businessContact && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.businessContact}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="field-businessEmail"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-navy/80"
              >
                <Mail className="h-3.5 w-3.5 text-honey-dark" />
                Business Email <span className="text-red-500">*</span>
              </label>
              <input
                id="field-businessEmail"
                name="businessEmail"
                type="email"
                required
                maxLength={FIELD_LIMITS.email.max}
                value={values.businessEmail}
                onChange={(e) =>
                  handleFieldChange("businessEmail", e.target.value)
                }
                placeholder="orders@ceylontrade.lk"
                aria-invalid={Boolean(errors.businessEmail)}
                className={cn(
                  inputBaseClass,
                  errors.businessEmail ? inputErrorClass : inputValidClass
                )}
              />
              {errors.businessEmail && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.businessEmail}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-navy px-6 py-4 font-heading text-sm font-bold text-white shadow-dashboard transition hover:bg-navy-light disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-honey" />
                <span>Submitting Platform Request...</span>
              </>
            ) : (
              <>
                <span>Submit Platform Request</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-honey text-navy">
                  <ArrowRight className="h-4 w-4 stroke-[2.4]" />
                </span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
