import { NextResponse } from "next/server";
import {
  OTHER_INDUSTRY_OPTION,
  sanitizeText,
  validateDemoFields,
  validateLogoMetadata,
  type DemoFieldErrors,
  type DemoFormValues,
} from "@/lib/demo-validation";

export const maxDuration = 60;

const MAX_REQUEST_BYTES = 2 * 1024 * 1024; // Safety guard above 1 MB logo + form text
const DEFAULT_B2B_API_URL =
  process.env.NODE_ENV === "production"
    ? "https://bee2bix.onrender.com"
    : "http://127.0.0.1:8000";
const B2B_API_URL = (
  process.env.B2B_API_URL || DEFAULT_B2B_API_URL
)
  .trim()
  .replace(/\/+$/, "");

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
    const selectedPlan = sanitizeText(formData.get("selectedPlan"));

    const values: DemoFormValues = {
      businessName: sanitizeText(formData.get("businessName")),
      ownerName: sanitizeText(formData.get("ownerName")),
      personalContact: sanitizeText(formData.get("personalContact")),
      personalEmail: sanitizeText(formData.get("personalEmail")).toLowerCase(),
      industryType: sanitizeText(formData.get("industryType")),
      customIndustry: sanitizeText(formData.get("customIndustry")),
      selectedPlan,
      locationAddress: sanitizeText(formData.get("locationAddress")),
      businessContact: sanitizeText(formData.get("businessContact")),
      businessEmail: sanitizeText(formData.get("businessEmail")).toLowerCase(),
    };

    // 4. Validate text fields
    const fieldErrors: DemoFieldErrors = validateDemoFields(values);

    // 5. Validate optional Business Logo (< 1 MB & valid image MIME)
    const rawLogo = formData.get("businessLogo");
    let validLogoFile: File | null = null;

    if (rawLogo && typeof rawLogo !== "string" && rawLogo.size > 0) {
      const logoError = validateLogoMetadata({
        name: rawLogo.name,
        size: rawLogo.size,
        type: rawLogo.type,
      });
      if (logoError) {
        fieldErrors.businessLogo = logoError;
      } else {
        validLogoFile = rawLogo;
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

    // 6. Forward validated submission to Bee2Bix Laravel Backend API
    const logoBytes = validLogoFile ? await validLogoFile.arrayBuffer() : null;
    const logoName = validLogoFile
      ? sanitizeText(validLogoFile.name).slice(0, 120) || "business-logo"
      : "";
    const logoType = validLogoFile?.type || "application/octet-stream";

    const buildOutboundFormData = (): FormData => {
      const outbound = new FormData();
      outbound.append("businessName", values.businessName);
      outbound.append("ownerName", values.ownerName);
      outbound.append("personalContact", values.personalContact);
      outbound.append("personalEmail", values.personalEmail);
      outbound.append("industryType", values.industryType);
      outbound.append(
        "customIndustry",
        values.industryType === OTHER_INDUSTRY_OPTION ? values.customIndustry : ""
      );
      outbound.append("locationAddress", values.locationAddress);
      outbound.append("businessContact", values.businessContact);
      outbound.append("businessEmail", values.businessEmail);
      if (selectedPlan) {
        outbound.append("selectedPlan", selectedPlan);
      }
      if (logoBytes) {
        outbound.append(
          "businessLogo",
          new Blob([logoBytes], { type: logoType }),
          logoName
        );
      }
      return outbound;
    };

    const sendToBackend = async (): Promise<Response> =>
      fetch(`${B2B_API_URL}/api/onboarding/submissions`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: buildOutboundFormData(),
        cache: "no-store",
        signal: AbortSignal.timeout(55_000),
      });

    let backendResponse: Response;
    try {
      backendResponse = await sendToBackend();

      // Auto-retry once if Render Free Tier returned a cold-start gateway status
      if ([502, 503, 504].includes(backendResponse.status)) {
        await new Promise((resolve) => setTimeout(resolve, 3000));
        backendResponse = await sendToBackend();
      }
    } catch (err) {
      console.error("[request-platform] Backend fetch failed:", err);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to reach the Bee2Bix platform server right now (it may be waking up). Please wait a few seconds and submit again.",
          fieldErrors: {} as DemoFieldErrors,
        },
        { status: 503 }
      );
    }

    const rawText = await backendResponse.text().catch(() => "");
    let backendData: {
      ok?: boolean;
      message?: string;
      fieldErrors?: DemoFieldErrors;
      [key: string]: unknown;
    } | null = null;

    if (rawText) {
      try {
        backendData = JSON.parse(rawText);
      } catch {
        backendData = null;
      }
    }

    if (!backendResponse.ok || !backendData?.ok) {
      console.error("[request-platform] Backend rejected submission:", {
        status: backendResponse.status,
        url: `${B2B_API_URL}/api/onboarding/submissions`,
        bodyPreview: rawText.slice(0, 400),
      });

      const isGatewayWakeup = [502, 503, 504].includes(backendResponse.status);
      const fallbackMessage = isGatewayWakeup
        ? "The Bee2Bix platform server is waking up right now. Please wait 5 seconds and click Submit again."
        : `Could not save your platform request (HTTP ${backendResponse.status}). Please try again.`;

      return NextResponse.json(
        {
          ok: false,
          message: backendData?.message || fallbackMessage,
          fieldErrors: (backendData?.fieldErrors ?? {}) as DemoFieldErrors,
        },
        { status: backendResponse.status || 400 }
      );
    }

    return NextResponse.json(backendData, { status: 200 });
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
