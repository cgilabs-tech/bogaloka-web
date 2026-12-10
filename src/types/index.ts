export type InquiryType = "merchant" | "supplier";

export type MerchantBusinessType =
  | "Restoran"
  | "Warung makan"
  | "Coffee shop"
  | "Bakery"
  | "Catering"
  | "Usaha rumahan"
  | "Lainnya";

export type SupplierCompanyType =
  | "Produsen"
  | "Supplier"
  | "Distributor"
  | "Lainnya";

export interface MerchantFormValues {
  fullName: string;
  businessName: string;
  whatsapp: string;
  email?: string;
  businessType: MerchantBusinessType;
  city: string;
  needs: string;
  notes?: string;
  consent: boolean;
}

export interface SupplierFormValues {
  picName: string;
  companyName: string;
  whatsapp: string;
  email: string;
  companyType: SupplierCompanyType;
  productCategory: string;
  distributionArea: string;
  notes: string;
  consent: boolean;
}

export interface MerchantInquiryPayload {
  type: "merchant";
  data: MerchantFormValues;
}

export interface SupplierInquiryPayload {
  type: "supplier";
  data: SupplierFormValues;
}

export type InquiryPayload = MerchantInquiryPayload | SupplierInquiryPayload;

export interface InquiryApiSuccess {
  ok: true;
  demo: boolean;
  message: string;
  referenceId: string;
}

export interface InquiryApiError {
  ok: false;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

export type InquiryApiResponse = InquiryApiSuccess | InquiryApiError;

export type AnalyticsEvent =
  | "primary_cta_click"
  | "whatsapp_click"
  | "supplier_cta_click"
  | "merchant_form_start"
  | "merchant_form_submit"
  | "supplier_form_start"
  | "supplier_form_submit"
  | "navigation_click";

export interface AnalyticsPayload {
  label?: string;
  location?: string;
  category?: string;
  destination?: string;
}

export interface Solution {
  id: string;
  index: string;
  title: string;
  description: string;
  categories: string[];
  image: string;
  imageAlt: string;
  cta: string;
  status?: string;
}

export interface NeedCategory {
  id: string;
  groupId: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  examples: string[];
  inquiryValue: string;
}

export interface NeedCategoryGroup {
  id: string;
  label: string;
  description: string;
}

export interface ValueProposition {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface BusinessSegment {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
