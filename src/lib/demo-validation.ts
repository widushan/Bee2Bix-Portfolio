export const OTHER_INDUSTRY_OPTION = "Other Wholesale Business";

export const INDUSTRY_TYPES = [
  "FMCG & Grocery Wholesale",
  "Pharmaceutical Distributor",
  "Hardware & Construction Supply",
  "Beverages, Dairy & Bakery",
  "Cosmetics & Personal Care",
  "Electronics & Spare Parts",
  "Multi-Category B2B Distributor",
  OTHER_INDUSTRY_OPTION,
] as const;

export const PRICING_PLANS = [
  {
    value: "Starter",
    label: "Starter — LKR 9,900 / month (Annual: LKR 7,900/mo)",
  },
  {
    value: "Growth",
    label: "Growth — LKR 18,900 / month • Most Popular (Annual: LKR 14,900/mo)",
  },
  {
    value: "Enterprise",
    label: "Enterprise — LKR 34,900 / month (Annual: LKR 27,900/mo)",
  },
] as const;

export const PRICING_PLAN_VALUES = PRICING_PLANS.map((plan) => plan.value);

export function resolvePricingPlan(rawPlan?: string): string {
  if (!rawPlan) return "";
  const normalized = sanitizeText(rawPlan).toLowerCase();
  const match = PRICING_PLANS.find(
    (plan) => plan.value.toLowerCase() === normalized
  );
  return match ? match.value : "";
}

export const MAX_LOGO_SIZE_BYTES = 1024 * 1024; // Strictly under 1 MB (1,048,576 bytes)

export const ALLOWED_LOGO_MIME_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
] as const;

export const FIELD_LIMITS = {
  businessName: { min: 2, max: 120 },
  ownerName: { min: 2, max: 80 },
  phone: { minDigits: 9, maxDigits: 15, maxLength: 20 },
  email: { max: 120 },
  customIndustry: { min: 2, max: 80 },
  locationAddress: { min: 5, max: 250 },
} as const;

export interface DemoFormValues {
  businessName: string;
  ownerName: string;
  personalContact: string;
  personalEmail: string;
  industryType: string;
  customIndustry: string;
  selectedPlan: string;
  locationAddress: string;
  businessContact: string;
  businessEmail: string;
}

export type DemoFieldName = keyof DemoFormValues | "businessLogo";
export type DemoFieldErrors = Partial<Record<DemoFieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_REGEX = /^[+\d\s()-]+$/;
const NAME_CHARS_REGEX = /^[A-Za-z\u00C0-\u024F\u0D80-\u0DFF\s.'-]+$/;

export function sanitizeText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ");
}

export function validatePhone(
  rawValue: string,
  label: string
): string | undefined {
  const value = sanitizeText(rawValue);
  if (!value) return `${label} is required.`;
  if (value.length > FIELD_LIMITS.phone.maxLength) {
    return `${label} must be ${FIELD_LIMITS.phone.maxLength} characters or fewer.`;
  }
  if (!PHONE_CHARS_REGEX.test(value)) {
    return `${label} can only contain digits, +, spaces, hyphens, or parentheses.`;
  }
  const digitCount = value.replace(/\D/g, "").length;
  if (
    digitCount < FIELD_LIMITS.phone.minDigits ||
    digitCount > FIELD_LIMITS.phone.maxDigits
  ) {
    return `${label} must contain between ${FIELD_LIMITS.phone.minDigits} and ${FIELD_LIMITS.phone.maxDigits} digits.`;
  }
  return undefined;
}

export function validateEmail(
  rawValue: string,
  label: string
): string | undefined {
  const value = sanitizeText(rawValue).toLowerCase();
  if (!value) return `${label} is required.`;
  if (value.length > FIELD_LIMITS.email.max) {
    return `${label} must be ${FIELD_LIMITS.email.max} characters or fewer.`;
  }
  if (!EMAIL_REGEX.test(value)) {
    return `Please enter a valid ${label.toLowerCase()} (e.g., name@company.com).`;
  }
  return undefined;
}

export function validateLogoMetadata(
  file: { name: string; size: number; type: string } | null
): string | undefined {
  if (!file || file.size === 0) return undefined; // Optional logo

  const isAllowedMime = ALLOWED_LOGO_MIME_TYPES.includes(
    file.type as (typeof ALLOWED_LOGO_MIME_TYPES)[number]
  );

  if (!isAllowedMime) {
    return "Business logo must be a PNG, JPG, WEBP, or SVG image.";
  }

  if (file.size >= MAX_LOGO_SIZE_BYTES) {
    return "Business logo must be smaller than 1 MB.";
  }

  return undefined;
}

export function validateDemoFields(values: DemoFormValues): DemoFieldErrors {
  const errors: DemoFieldErrors = {};

  const businessName = sanitizeText(values.businessName);
  if (!businessName) {
    errors.businessName = "Distribution / Business Name is required.";
  } else if (businessName.length < FIELD_LIMITS.businessName.min) {
    errors.businessName = `Business name must be at least ${FIELD_LIMITS.businessName.min} characters.`;
  } else if (businessName.length > FIELD_LIMITS.businessName.max) {
    errors.businessName = `Business name must be ${FIELD_LIMITS.businessName.max} characters or fewer.`;
  }

  const ownerName = sanitizeText(values.ownerName);
  if (!ownerName) {
    errors.ownerName = "Owner Name is required.";
  } else if (ownerName.length < FIELD_LIMITS.ownerName.min) {
    errors.ownerName = `Owner name must be at least ${FIELD_LIMITS.ownerName.min} characters.`;
  } else if (ownerName.length > FIELD_LIMITS.ownerName.max) {
    errors.ownerName = `Owner name must be ${FIELD_LIMITS.ownerName.max} characters or fewer.`;
  } else if (!NAME_CHARS_REGEX.test(ownerName)) {
    errors.ownerName =
      "Owner name should only contain letters, spaces, dots, hyphens, or apostrophes.";
  }

  const personalContactError = validatePhone(
    values.personalContact,
    "Personal Contact No"
  );
  if (personalContactError) errors.personalContact = personalContactError;

  const personalEmailError = validateEmail(
    values.personalEmail,
    "Personal Email"
  );
  if (personalEmailError) errors.personalEmail = personalEmailError;

  const industryType = sanitizeText(values.industryType);
  if (
    !industryType ||
    !INDUSTRY_TYPES.includes(industryType as (typeof INDUSTRY_TYPES)[number])
  ) {
    errors.industryType = "Please select a valid Industry Type.";
  }

  if (industryType === OTHER_INDUSTRY_OPTION) {
    const customIndustry = sanitizeText(values.customIndustry);
    if (!customIndustry) {
      errors.customIndustry = "Please specify your wholesale business type.";
    } else if (customIndustry.length < FIELD_LIMITS.customIndustry.min) {
      errors.customIndustry = `Business type must be at least ${FIELD_LIMITS.customIndustry.min} characters.`;
    } else if (customIndustry.length > FIELD_LIMITS.customIndustry.max) {
      errors.customIndustry = `Business type must be ${FIELD_LIMITS.customIndustry.max} characters or fewer.`;
    }
  }

  const selectedPlan = sanitizeText(values.selectedPlan);
  if (
    selectedPlan &&
    !PRICING_PLAN_VALUES.includes(
      selectedPlan as (typeof PRICING_PLAN_VALUES)[number]
    )
  ) {
    errors.selectedPlan = "Please select a valid Pricing Plan.";
  }

  const locationAddress = sanitizeText(values.locationAddress);
  if (!locationAddress) {
    errors.locationAddress = "Location Address is required.";
  } else if (locationAddress.length < FIELD_LIMITS.locationAddress.min) {
    errors.locationAddress = `Please enter a complete address (at least ${FIELD_LIMITS.locationAddress.min} characters).`;
  } else if (locationAddress.length > FIELD_LIMITS.locationAddress.max) {
    errors.locationAddress = `Location address must be ${FIELD_LIMITS.locationAddress.max} characters or fewer.`;
  }

  const businessContactError = validatePhone(
    values.businessContact,
    "Business Contact No"
  );
  if (businessContactError) errors.businessContact = businessContactError;

  const businessEmailError = validateEmail(
    values.businessEmail,
    "Business Email"
  );
  if (businessEmailError) errors.businessEmail = businessEmailError;

  return errors;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
