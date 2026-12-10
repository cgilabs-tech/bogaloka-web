import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { inquiryEnvelopeSchema } from "@/lib/validations";
import { inquiryService } from "@/lib/inquiry-service";
import type { InquiryPayload } from "@/types";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Permintaan tidak valid." },
      { status: 400 },
    );
  }

  try {
    const parsed = inquiryEnvelopeSchema.parse(body);
    const result = await inquiryService.submit(parsed as InquiryPayload);

    return NextResponse.json(result, {
      status: result.ok ? 200 : 422,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors: Record<string, string[]> = {};

      for (const issue of error.issues) {
        const field = issue.path.slice(1).join(".") || "form";
        fieldErrors[field] = [...(fieldErrors[field] ?? []), issue.message];
      }

      return NextResponse.json(
        {
          ok: false,
          message: "Beberapa data belum valid. Periksa kembali formulir.",
          fieldErrors,
        },
        { status: 422, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message: "Terjadi kesalahan saat memproses permintaan.",
      },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
