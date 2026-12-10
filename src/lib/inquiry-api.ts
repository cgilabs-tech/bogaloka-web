import type { InquiryApiResponse, InquiryPayload } from "@/types";

export async function submitInquiry(
  payload: InquiryPayload,
): Promise<InquiryApiResponse> {
  const response = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let body: InquiryApiResponse;
  try {
    body = (await response.json()) as InquiryApiResponse;
  } catch {
    return {
      ok: false,
      message: "Terjadi kesalahan pada layanan permintaan. Coba kembali.",
    };
  }

  if (!response.ok && body.ok) {
    return {
      ok: false,
      message: "Terjadi kesalahan pada layanan permintaan. Coba kembali.",
    };
  }

  return body;
}
