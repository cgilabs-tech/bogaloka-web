"use client";

import type { InquiryType } from "@/types";

export const PRESELECT_CATEGORY_EVENT = "bogaloka:preselect-category";
export const SELECT_INQUIRY_TYPE_EVENT = "bogaloka:select-inquiry-type";

export interface PreselectCategoryDetail {
  category: string;
  inquiryType?: InquiryType;
  note?: string;
}

export function preselectCategory(
  category: string,
  options: Omit<PreselectCategoryDetail, "category"> = {},
) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent<PreselectCategoryDetail>(PRESELECT_CATEGORY_EVENT, {
      detail: { category, inquiryType: options.inquiryType ?? "merchant", note: options.note },
    }),
  );
  window.dispatchEvent(
    new CustomEvent<InquiryType>(SELECT_INQUIRY_TYPE_EVENT, {
      detail: options.inquiryType ?? "merchant",
    }),
  );
}

export function selectInquiryType(type: InquiryType) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<InquiryType>(SELECT_INQUIRY_TYPE_EVENT, { detail: type }),
  );
}

export function scrollToContact() {
  document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
}
