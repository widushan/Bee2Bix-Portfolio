import { NextResponse } from "next/server";
import {
  OTHER_INDUSTRY_OPTION,
  sanitizeText,
  validateDemoFields,
  validateLogoMetadata,
  type DemoFieldErrors,
  type DemoFormValues,
} from "@/lib/demo-validation";

const MAX_REQUEST_BYTES = 2 * 1024 * 1024; // Safety guard above 1 MB logo + form text

export async function POST(request: Request) {
  try {
    // 1. Guard oversized payloads before reading into memory
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Upload size is too large. Please keep your business logo under 1 MB.",
            fieldErrors: {
              businessLogo: "Business logo must be smaller than 1 MB.",
            } as DemoFieldErrors,
          },
          { status: 413 }
        );
      }
    }

    // 2. Verify multipart/form-data safely
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request format. Please submit the form again.",
          fieldErrors: {} as DemoFieldErrors,
        },
        { status: 400 }
      );
    }

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        {
          ok: false,
          message:
            "We could not read your submission. Please check your image file and try again.",
          fieldErrors: {} as DemoFieldErrors,
        },
        { status: 400 }
      );
    }

    // 3. Extract & normalize all text fields
    const values: DemoFormValues = {
      businessName: sanitizeText(formData.get("businessName")),
      ownerName: sanitizeText(formData.get("ownerName")),
      personalContact: sanitizeText(formData.get("personalContact")),
      personalEmail: sanitizeText(formData.get("personalEmail")).toLowerCase(),
      industryType: sanitizeText(formData.get("industryType")),
      customIndustry: sanitizeText(formData.get("customIndustry")),
      locationAddress: sanitizeText(formData.get("locationAddress")),
      businessContact: sanitizeText(formData.get("businessContact")),
      businessEmail: sanitizeText(formData.get("businessEmail")).toLowerCase(),
    };

    const selectedPlan = sanitizeText(formData.get("selectedPlan"));

    // 4. Validate text fields
    const fieldErrors: DemoFieldErrors = validateDemoFields(values);

    // 5. Validate optional Business Logo (< 1 MB & valid image MIME)
    const rawLogo = formData.get("businessLogo");
    let logoSummary: { name: string; size: number; type: string } | null = null;

    if (rawLogo && typeof rawLogo !== "string") {
      if (rawLogo.size > 0) {
        const logoError = validateLogoMetadata({
          name: rawLogo.name,
          size: rawLogo.size,
          type: rawLogo.type,
        });
        if (logoError) {
          fieldErrors.businessLogo = logoError;
        } else {
          logoSummary = {
            name: sanitizeText(rawLogo.name).slice(0, 120) || "business-logo",
            size: rawLogo.size,
            type: rawLogo.type,
          };
        }
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 6. Generate clean onboarding request reference & return summary
    const referenceId = `B2B-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const resolvedIndustry =
      values.industryType === OTHER_INDUSTRY_OPTION
        ? values.customIndustry
        : values.industryType;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        message:
          "Your B2B platform request has been received! Our Bee2Bix onboarding team will review your details and contact you shortly.",
        summary: {
          businessName: values.businessName,
          ownerName: values.ownerName,
          personalContact: values.personalContact,
          personalEmail: values.personalEmail,
          industry: resolvedIndustry,
          locationAddress: values.locationAddress,
          businessContact: values.businessContact,
          businessEmail: values.businessEmail,
          selectedPlan: selectedPlan || undefined,
          logo: logoSummary,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Something went wrong while submitting your request. Please check your inputs and try again.",
        fieldErrors: {} as DemoFieldErrors,
      },
      { status: 400 }
    );
  }
}
