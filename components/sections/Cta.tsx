"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Send, MessageCircle, CheckCircle, AlertCircle } from "lucide-react";
import { useLang } from "@/lib/context";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { contactSchema, type ContactFormValues } from "@/lib/schema";
import { cn } from "@/lib/utils";

async function submitContact(data: ContactFormValues) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Error");
  return json;
}

export function Cta() {
  const { t } = useLang();
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const mutation = useMutation({
    mutationFn: submitContact,
    onSuccess: () => {
      reset();
      setTimeout(() => mutation.reset(), 5000);
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    mutation.mutate(data);
  };

  const inputClass = cn(
    "w-full px-4 py-3 text-sm rounded-xl border transition-all outline-none",
    "bg-white/10 text-white placeholder:text-white/50",
    "border-white/20 focus:border-white/60 focus:ring-1 focus:ring-white/30"
  );

  const errorClass = "text-pink-300 text-xs mt-1";

  return (
    <section
      id="cta"
      className="section-padding relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a0a3e 0%, #2d1a6e 40%, #3730a3 70%, #1e1b4b 100%)",
      }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-30"
        style={{
          background: "radial-gradient(circle, #7c3aed, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, #4f46e5, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <SectionLabel centered className="text-purple-300 before:bg-purple-400">
            {t.cta.sectionLabel}
          </SectionLabel>

          <h2
            className="font-display font-extrabold leading-tight tracking-tighter text-white mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            {t.cta.titleLine1}{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(90deg, #a78bfa, #f0abfc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {t.cta.titleHighlight}
            </em>
            {t.cta.titleLine3}
          </h2>

          <p className="text-white/60 leading-relaxed mb-8 text-sm sm:text-base">
            {t.cta.description}
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl transition-all hover:-translate-y-0.5 text-[#2d1a6e]"
              style={{ background: "linear-gradient(135deg, #a78bfa, #f0abfc)" }}
            >
              <Send size={15} />
              {t.cta.btn1}
            </button>
            <a
              href="https://wa.me/23670989718"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white border border-white/30 rounded-xl hover:border-white/70 hover:bg-white/10 transition-all hover:-translate-y-0.5"
            >
              <MessageCircle size={15} />
              {t.cta.btn2}
            </a>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={false}
          animate={{ height: showForm ? "auto" : 0, opacity: showForm ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div
            className="max-w-xl mx-auto p-8 rounded-2xl border border-white/10"
            style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)" }}
          >
            {mutation.isSuccess ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <CheckCircle size={40} className="text-green-400" />
                <p className="text-white font-medium">{t.contact.successMessage}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      {...register("name")}
                      placeholder={t.contact.namePlaceholder}
                      className={inputClass}
                    />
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

                <div>
                  <input
                    {...register("subject")}
                    placeholder={t.contact.subjectPlaceholder}
                    className={inputClass}
                  />
                  {errors.subject && <p className={errorClass}>{errors.subject.message}</p>}
                </div>

                <div>
                  <select
                    {...register("budget")}
                    className={cn(inputClass, "appearance-none cursor-pointer")}
                    defaultValue=""
                  >
                    <option value="" disabled className="bg-gray-900 text-gray-400">
                      {t.contact.budgetLabel}
                    </option>
                    {t.contact.budgetOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-gray-900 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    className={cn(inputClass, "resize-none")}
                  />
                  {errors.message && <p className={errorClass}>{errors.message.message}</p>}
                </div>

                {mutation.isError && (
                  <div className="flex items-center gap-2 text-pink-300 text-sm">
                    <AlertCircle size={14} />
                    {t.contact.errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={mutation.isPending}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed text-[#2d1a6e] hover:-translate-y-0.5"
                  style={{ background: "linear-gradient(135deg, #a78bfa, #f0abfc)" }}
                >
                  {mutation.isPending ? (
                    <span className="w-4 h-4 border-2 border-[#2d1a6e]/30 border-t-[#2d1a6e] rounded-full animate-spin" />
                  ) : (
                    <Send size={14} />
                  )}
                  {t.contact.submitLabel}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
