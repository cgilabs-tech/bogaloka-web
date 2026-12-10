"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { merchantBusinessTypes } from "@/config/content";
import { merchantSchema, type MerchantSchema } from "@/lib/validations";
import { submitInquiry } from "@/lib/inquiry-api";
import { trackEvent } from "@/lib/analytics";
import type { InquiryApiSuccess, MerchantBusinessType } from "@/types";
import { Field, describedBy } from "@/components/ui/FormField";
import { InquirySuccess } from "./InquirySuccess";

export interface PreselectState {
  category: string;
  note?: string;
  nonce: number;
}

const defaults: MerchantSchema = {
  fullName: "",
  businessName: "",
  whatsapp: "",
  email: "",
  businessType: "" as MerchantBusinessType,
  city: "",
  needs: "",
  notes: "",
  consent: false,
};

export function MerchantInquiryForm({
  preselect,
}: {
  preselect: PreselectState | null;
}) {
  const [success, setSuccess] = useState<InquiryApiSuccess | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const started = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    clearErrors,
    setError,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<MerchantSchema>({
    resolver: zodResolver(merchantSchema),
    defaultValues: defaults,
    mode: "onBlur",
  });

  const needsValue = watch("needs");

  useEffect(() => {
    if (!isDirty || started.current) return;
    started.current = true;
    trackEvent("merchant_form_start", { location: "contact_form" });
  }, [isDirty]);

  useEffect(() => {
    if (!preselect) return;
    setValue("needs", preselect.note ?? `Saya ingin mendiskusikan ${preselect.category}.`, {
      shouldDirty: false,
      shouldValidate: false,
    });
    clearErrors("needs");
    setSuccess(null);
  }, [preselect, setValue, clearErrors]);

  const onSubmit = async (data: MerchantSchema) => {
    setServerError(null);
    trackEvent("merchant_form_submit", {
      location: "contact_form",
      category: data.needs.slice(0, 40),
    });

    try {
      const result = await submitInquiry({ type: "merchant", data });
      if (!result.ok) {
        setServerError(result.message);
        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([field, messages]) => {
            setError(field as keyof MerchantSchema, {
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Formulir konsultasi merchant">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="merchant-fullName"
          label="Nama lengkap"
          required
          error={errors.fullName?.message}
        >
          <input
            id="merchant-fullName"
            type="text"
            autoComplete="name"
            placeholder="Nama Anda"
            className="field-base"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy("merchant-fullName", errors.fullName?.message)}
            {...register("fullName")}
          />
        </Field>

        <Field
          id="merchant-businessName"
          label="Nama usaha"
          required
          error={errors.businessName?.message}
        >
          <input
            id="merchant-businessName"
            type="text"
            autoComplete="organization"
            placeholder="Nama usaha atau brand"
            className="field-base"
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={describedBy("merchant-businessName", errors.businessName?.message)}
            {...register("businessName")}
          />
        </Field>

        <Field
          id="merchant-whatsapp"
          label="Nomor WhatsApp"
          required
          hint="Contoh: 0812 3456 7890"
          error={errors.whatsapp?.message}
        >
          <input
            id="merchant-whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="08xx xxxx xxxx"
            className="field-base"
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={describedBy(
              "merchant-whatsapp",
              errors.whatsapp?.message,
              "hint",
            )}
            {...register("whatsapp")}
          />
        </Field>

        <Field
          id="merchant-email"
          label="Email"
          optional
          error={errors.email?.message}
        >
          <input
            id="merchant-email"
            type="email"
            autoComplete="email"
            placeholder="nama@usaha.com"
            className="field-base"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("merchant-email", errors.email?.message)}
            {...register("email")}
          />
        </Field>

        <Field
          id="merchant-businessType"
          label="Jenis usaha"
          required
          error={errors.businessType?.message}
        >
          <select
            id="merchant-businessType"
            className="field-base appearance-none bg-[length:1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23174B38' stroke-width='1.6'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")",
            }}
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={describedBy("merchant-businessType", errors.businessType?.message)}
            {...register("businessType")}
          >
            <option value="" disabled>
              Pilih jenis usaha
            </option>
            {merchantBusinessTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="merchant-city"
          label="Kota / lokasi usaha"
          required
          error={errors.city?.message}
        >
          <input
            id="merchant-city"
            type="text"
            autoComplete="address-level2"
            placeholder="Contoh: Yogyakarta"
            className="field-base"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={describedBy("merchant-city", errors.city?.message)}
            {...register("city")}
          />
        </Field>

        <Field
          id="merchant-needs"
          label="Kebutuhan yang ingin didiskusikan"
          required
          error={errors.needs?.message}
          hint="Sebutkan kategori, produk, atau kebutuhan operasional yang sedang Anda pertimbangkan."
          className="sm:col-span-2"
        >
          <textarea
            id="merchant-needs"
            rows={4}
            placeholder="Contoh: kebutuhan bahan baku rutin, kemasan produk, atau peralatan dapur."
            className="field-base resize-y"
            aria-invalid={Boolean(errors.needs)}
            aria-describedby={describedBy(
              "merchant-needs",
              errors.needs?.message,
              "hint",
            )}
            {...register("needs")}
          />
          <span className="self-end text-xs text-ink-soft">
            {needsValue?.length ?? 0}/1200
          </span>
        </Field>

        <Field
          id="merchant-notes"
          label="Catatan tambahan"
          optional
          error={errors.notes?.message}
          className="sm:col-span-2"
        >
          <textarea
            id="merchant-notes"
            rows={3}
            placeholder="Informasi lain yang relevan, misalnya volume perkiraan atau waktu kebutuhan."
            className="field-base resize-y"
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={describedBy("merchant-notes", errors.notes?.message)}
            {...register("notes")}
          />
        </Field>
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-[0.8rem] leading-6 text-ink-soft">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 rounded border-forest/30 accent-forest"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy("merchant-consent", errors.consent?.message)}
            {...register("consent")}
          />
          <span>
            Saya menyetujui pemrosesan data yang saya kirim untuk keperluan
            tindak lanjut permintaan. Lihat{" "}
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
            id="merchant-consent-error"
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
              Kirim Permintaan
              <Send className="h-4 w-4 text-orange" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
