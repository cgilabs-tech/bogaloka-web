"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import {
  supplierCompanyTypes,
  supplierProductCategories,
} from "@/config/content";
import { supplierSchema, type SupplierSchema } from "@/lib/validations";
import { submitInquiry } from "@/lib/inquiry-api";
import { trackEvent } from "@/lib/analytics";
import type {
  InquiryApiSuccess,
  SupplierCompanyType,
} from "@/types";
import { Field, describedBy } from "@/components/ui/FormField";
import { InquirySuccess } from "./InquirySuccess";

const defaults: SupplierSchema = {
  picName: "",
  companyName: "",
  whatsapp: "",
  email: "",
  companyType: "" as SupplierCompanyType,
  productCategory: "",
  distributionArea: "",
  notes: "",
  consent: false,
};

export function SupplierInquiryForm() {
  const [success, setSuccess] = useState<InquiryApiSuccess | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<SupplierSchema>({
    resolver: zodResolver(supplierSchema),
    defaultValues: defaults,
    mode: "onBlur",
  });

  const notesValue = watch("notes");

  useEffect(() => {
    if (!isDirty || started.current) return;
    started.current = true;
    trackEvent("supplier_form_start", { location: "contact_form" });
  }, [isDirty]);

  const onSubmit = async (data: SupplierSchema) => {
    setServerError(null);
    trackEvent("supplier_form_submit", {
      location: "contact_form",
      category: data.productCategory,
    });

    try {
      const result = await submitInquiry({ type: "supplier", data });
      if (!result.ok) {
        setServerError(result.message);
        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([field, messages]) => {
            setError(field as keyof SupplierSchema, {
              type: "server",
              message: messages[0],
            });
          });
        }
        return;
      }
      setSuccess(result);
      reset(defaults);
    } catch {
      setServerError(
        "Tidak dapat terhubung ke layanan formulir. Periksa koneksi lalu coba kembali.",
      );
    }
  };

  if (success) {
    return (
      <InquirySuccess
        result={success}
        onReset={() => {
          setSuccess(null);
          reset(defaults);
          started.current = false;
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Formulir kemitraan supplier">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="supplier-picName"
          label="Nama PIC"
          required
          error={errors.picName?.message}
        >
          <input
            id="supplier-picName"
            type="text"
            autoComplete="name"
            placeholder="Nama penanggung jawab"
            className="field-base"
            aria-invalid={Boolean(errors.picName)}
            aria-describedby={describedBy("supplier-picName", errors.picName?.message)}
            {...register("picName")}
          />
        </Field>

        <Field
          id="supplier-companyName"
          label="Nama perusahaan / usaha"
          required
          error={errors.companyName?.message}
        >
          <input
            id="supplier-companyName"
            type="text"
            autoComplete="organization"
            placeholder="Nama perusahaan"
            className="field-base"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={describedBy("supplier-companyName", errors.companyName?.message)}
            {...register("companyName")}
          />
        </Field>

        <Field
          id="supplier-whatsapp"
          label="Nomor WhatsApp"
          required
          hint="Contoh: 0812 3456 7890"
          error={errors.whatsapp?.message}
        >
          <input
            id="supplier-whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xx xxxx xxxx"
            className="field-base"
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={describedBy(
              "supplier-whatsapp",
              errors.whatsapp?.message,
              "hint",
            )}
            {...register("whatsapp")}
          />
        </Field>

        <Field
          id="supplier-email"
          label="Email"
          required
          error={errors.email?.message}
        >
          <input
            id="supplier-email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.com"
            className="field-base"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("supplier-email", errors.email?.message)}
            {...register("email")}
          />
        </Field>

        <Field
          id="supplier-companyType"
          label="Jenis perusahaan"
          required
          error={errors.companyType?.message}
        >
          <select
            id="supplier-companyType"
            className="field-base appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23174B38' stroke-width='1.6'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")",
            }}
            aria-invalid={Boolean(errors.companyType)}
            aria-describedby={describedBy("supplier-companyType", errors.companyType?.message)}
            {...register("companyType")}
          >
            <option value="" disabled>
              Pilih jenis perusahaan
            </option>
            {supplierCompanyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="supplier-productCategory"
          label="Kategori produk"
          required
          error={errors.productCategory?.message}
        >
          <select
            id="supplier-productCategory"
            className="field-base appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23174B38' stroke-width='1.6'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")",
            }}
            aria-invalid={Boolean(errors.productCategory)}
            aria-describedby={describedBy(
              "supplier-productCategory",
              errors.productCategory?.message,
            )}
            {...register("productCategory")}
          >
            <option value="" disabled>
              Pilih kategori utama
            </option>
            {supplierProductCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="supplier-distributionArea"
          label="Area distribusi"
          required
          error={errors.distributionArea?.message}
          className="sm:col-span-2"
        >
          <input
            id="supplier-distributionArea"
            type="text"
            placeholder="Contoh: Yogyakarta dan sekitarnya"
            className="field-base"
            aria-invalid={Boolean(errors.distributionArea)}
            aria-describedby={describedBy(
              "supplier-distributionArea",
              errors.distributionArea?.message,
            )}
            {...register("distributionArea")}
          />
        </Field>

        <Field
          id="supplier-notes"
          label="Catatan atau penawaran singkat"
          required
          error={errors.notes?.message}
          hint="Jelaskan produk, kapasitas, dan relevansi untuk kebutuhan bisnis kuliner."
          className="sm:col-span-2"
        >
          <textarea
            id="supplier-notes"
            rows={4}
            placeholder="Ringkasan produk atau penawaran kerja sama."
            className="field-base resize-y"
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={describedBy(
              "supplier-notes",
              errors.notes?.message,
              "hint",
            )}
            {...register("notes")}
          />
          <span className="self-end text-xs text-ink-soft">
            {notesValue?.length ?? 0}/1200
          </span>
        </Field>
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-[0.8rem] leading-6 text-ink-soft">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 rounded border-forest/30 accent-forest"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("supplier-consent", errors.consent?.message)}
            {...register("consent")}
          />
          <span>
            Saya menyetujui pemrosesan data yang saya kirim untuk keperluan
            evaluasi kerja sama. Lihat{" "}
            <a
              href="/privacy-policy"
              className="font-semibold text-forest underline underline-offset-2"
            >
              Kebijakan Privasi
            </a>
            .
          </span>
        </label>
        {errors.consent?.message && (
          <p
            id="supplier-consent-error"
            role="alert"
            className="mt-2 text-xs font-semibold text-[#A63E31]"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#B34A3C]/25 bg-[#B34A3C]/[0.06] px-4 py-3 text-[0.75rem] leading-6 text-[#8E372B]"
        >
          {serverError}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-ink-soft">
          Mode demo: formulir tervalidasi tetapi belum terhubung ke layanan
          pengiriman.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-[0.8rem] font-bold text-cream transition-colors hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Memproses…
            </>
          ) : (
            <>
              Ajukan Kerja Sama
              <Send className="h-4 w-4 text-orange" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
