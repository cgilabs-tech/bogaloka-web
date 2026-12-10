import { createReferenceId } from "./utils";
import type {
  InquiryApiResponse,
  InquiryPayload,
  MerchantInquiryPayload,
  SupplierInquiryPayload,
} from "@/types";

export interface InquiryDeliveryAdapter {
  readonly mode: "demo" | "custom";
  deliver(payload: InquiryPayload): Promise<InquiryApiResponse>;
}

/**
 * Demo adapter. It intentionally does not persist or deliver data.
 * Replace this adapter with an email, CRM, WhatsApp Business, or backend
 * integration before production. Keep the same return contract.
 */
class DemoInquiryAdapter implements InquiryDeliveryAdapter {
  readonly mode = "demo" as const;

  async deliver(payload: InquiryPayload): Promise<InquiryApiResponse> {
    const referenceId = createReferenceId(
      payload.type === "merchant" ? "BL-M" : "BL-S",
    );

    return {
      ok: true,
      demo: true,
      referenceId,
      message:
        "Mode demo aktif. Data formulir tidak dikirim atau disimpan. Hubungkan layanan pengiriman sebelum situs digunakan untuk menerima permintaan nyata.",
    };
  }
}

function isMerchantPayload(
  payload: InquiryPayload,
): payload is MerchantInquiryPayload {
  return payload.type === "merchant";
}

function isSupplierPayload(
  payload: InquiryPayload,
): payload is SupplierInquiryPayload {
  return payload.type === "supplier";
}

export const inquiryService = {
  adapter: new DemoInquiryAdapter() as InquiryDeliveryAdapter,

  async submit(payload: InquiryPayload): Promise<InquiryApiResponse> {
    if (!isMerchantPayload(payload) && !isSupplierPayload(payload)) {
      return {
        ok: false,
        message: "Jenis permintaan tidak dikenali.",
      };
    }

    return this.adapter.deliver(payload);
  },
};

export { isMerchantPayload, isSupplierPayload };
