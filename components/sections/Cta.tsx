"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/context";
import { contactSchema, type ContactFormValues } from "@/lib/schema";
import { cn } from "@/lib/utils";

/** Hermann's WhatsApp number, international format without "+" (Central African Republic, +236). */
export const WHATSAPP_NUMBER = "23672907852";

const inputClass = cn(
  "w-full px-3.5 py-2.5 text-sm rounded-lg outline-none transition-all",
  "bg-[var(--soft)] text-[var(--ink)] placeholder:text-[var(--faint)]",
  "border border-[var(--border)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
);
const errorClass = "mt-1 text-[11px] text-red-500";

type Status = "idle" | "opened" | "error";

export function Cta() {
  const { t } = useLang();
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  // Builds the WhatsApp message from the form and opens a chat with it pre-filled.
  const sendToWhatsApp = (data: ContactFormValues) => {
    const c = t.contact;
    const text = [
      c.waIntro,
      "",
      `*${c.waName} :* ${data.name}`,
      `*${c.waEmail} :* ${data.email}`,
      `*${c.waSubject} :* ${data.subject}`,
      data.budget ? `*${c.waBudget} :* ${data.budget}` : null,
      "",
      data.message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    try {
      // A new tab keeps the portfolio open; if the browser blocks it, go there directly.
      // (No "noopener" feature here: it would make window.open always return null.)
      const win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url;
      setStatus("opened");
      reset();
      setTimeout(() => setStatus("idle"), 8000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="cta" className="section-y">
      <div className="column">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-[560px] mx-auto"
        >
          <h2
            className="font-serif text-[var(--ink)] leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2.1rem, 4.5vw, 2.9rem)" }}
          >
            {t.cta.title}
          </h2>
          <p className="mt-3 mb-8 text-sm leading-relaxed text-[var(--muted)]">{t.cta.description}</p>

          {status === "opened" ? (
            <div className="flex flex-col items-center gap-3 py-12 px-6 text-center rounded-2xl border border-[var(--border)] bg-[var(--soft)]">
              <CheckCircle size={36} className="text-emerald-500" />
              <p className="text-sm font-medium text-[var(--ink)]">{t.contact.successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(sendToWhatsApp)} noValidate className="flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input {...register("name")} placeholder={t.contact.namePlaceholder} className={inputClass} />
                  {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                </div>
                <div>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    className={inputClass}
                  />
                  {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input {...register("subject")} placeholder={t.contact.subjectPlaceholder} className={inputClass} />
                  {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
                </div>
                <select {...register("budget")} defaultValue="" className={cn(inputClass, "cursor-pointer")}>
                  <option value="">{t.contact.budgetLabel}</option>
                  {t.contact.budgetOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder={t.contact.messagePlaceholder}
                  className={cn(inputClass, "resize-none")}
                />
                {errors.message && <p className={errorClass}>{errors.message.message}</p>}
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-sm text-red-500">
                  <AlertCircle size={14} />
                  {t.contact.errorMessage}
                </div>
              )}

              <button
                type="submit"
                className="mt-1 flex items-center justify-center gap-2 py-3 text-sm font-medium text-white rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] transition-all shadow-[0_10px_28px_-8px_var(--accent)]"
              >
                <MessageCircle size={15} />
                {t.contact.submitLabel}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
