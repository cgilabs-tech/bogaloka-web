import { z } from "zod";

const indonesianPhone = z
  .string()
  .trim()
  .min(9, "Nomor WhatsApp minimal 9 digit.")
  .max(20, "Nomor WhatsApp terlalu panjang.")
  .regex(
    /^(\+?62|0)[0-9\s-]+$/,
    "Gunakan format nomor Indonesia, contoh 0812 3456 7890.",
  );

const optionalEmail = z
  .string()
  .trim()
  .max(160, "Email terlalu panjang.")
  .refine(
    (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    "Format email tidak valid.",
  )
  .optional();

const requiredEmail = z
  .string()
  .trim()
  .min(1, "Email wajib diisi.")
  .max(160, "Email terlalu panjang.")
  .email("Format email tidak valid.");

const consent = z.boolean().refine((value) => value === true, {
  message: "Persetujuan privasi wajib dicentang.",
});

export const merchantSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Nama lengkap minimal 2 karakter.")
    .max(100, "Nama lengkap terlalu panjang."),
  businessName: z
    .string()
    .trim()
    .min(2, "Nama usaha minimal 2 karakter.")
    .max(120, "Nama usaha terlalu panjang."),
  whatsapp: indonesianPhone,
  email: optionalEmail,
  businessType: z.enum([
    "Restoran",
    "Warung makan",
    "Coffee shop",
    "Bakery",
    "Catering",
    "Usaha rumahan",
    "Lainnya",
  ]),
  city: z
    .string()
    .trim()
    .min(2, "Kota atau lokasi usaha wajib diisi.")
    .max(100, "Lokasi terlalu panjang."),
  needs: z
    .string()
    .trim()
    .min(8, "Ceritakan kebutuhan Anda minimal 8 karakter.")
    .max(1200, "Kebutuhan terlalu panjang."),
  notes: z
    .string()
    .trim()
    .max(1000, "Catatan terlalu panjang.")
    .optional(),
  consent,
});

export const supplierSchema = z.object({
  picName: z
    .string()
    .trim()
    .min(2, "Nama PIC minimal 2 karakter.")
    .max(100, "Nama PIC terlalu panjang."),
  companyName: z
    .string()
    .trim()
    .min(2, "Nama perusahaan minimal 2 karakter.")
    .max(160, "Nama perusahaan terlalu panjang."),
  whatsapp: indonesianPhone,
  email: requiredEmail,
  companyType: z.enum(["Produsen", "Supplier", "Distributor", "Lainnya"]),
  productCategory: z
    .string()
    .trim()
    .min(1, "Kategori produk wajib dipilih."),
  distributionArea: z
    .string()
    .trim()
    .min(2, "Area distribusi wajib diisi.")
    .max(160, "Area distribusi terlalu panjang."),
  notes: z
    .string()
    .trim()
    .min(10, "Jelaskan penawaran singkat minimal 10 karakter.")
    .max(1200, "Catatan terlalu panjang."),
  consent,
});

export const inquiryEnvelopeSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("merchant"),
    data: merchantSchema,
  }),
  z.object({
    type: z.literal("supplier"),
    data: supplierSchema,
  }),
]);

export type MerchantSchema = z.infer<typeof merchantSchema>;
export type SupplierSchema = z.infer<typeof supplierSchema>;
