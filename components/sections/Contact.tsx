"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, Copy, Send, Mail } from "lucide-react";
import confetti from "canvas-confetti";
import { BrutalistButton } from "../ui/BrutalistButton";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface ContactFormData {
  nama: string;
  email: string;
  pesan: string;
}

export const Contact: React.FC = () => {
  const { t, lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>();

  const currentValues = watch();

  const handleOpenMailtoDraft = () => {
    const nama = currentValues.nama?.trim() || "";
    const email = currentValues.email?.trim() || "";
    const pesan = currentValues.pesan?.trim() || "";

    const subject = encodeURIComponent(
      nama ? `[Portofolio] Pesan dari ${nama}` : `[Portofolio] Pesan Baru untuk Muhammad Rifky`
    );
    const body = encodeURIComponent(
      `Halo Muhammad Rifky,\n\n${pesan || "[Tulis detail ide/proyek Anda di sini]"}\n\nSalam,\n${nama || "[Nama Lengkap]"}${
        email ? `\nEmail Kontak: ${email}` : ""
      }`
    );

    window.open(`mailto:${t.contact.email}?subject=${subject}&body=${body}`, "_blank");
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#FFE14D", "#FF5DA2", "#4D7CFF", "#FFFDF5"],
    });
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    // Strategy 1: Web3Forms submission (Direct client-to-email for GitHub Pages / Static hosting)
    if (web3FormsKey) {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsKey,
            name: data.nama,
            email: data.email,
            message: data.pesan,
            subject: `📬 [PORTOFOLIO] Pesan Baru dari ${data.nama}`,
            from_name: `${data.nama} (via Portofolio)`,
          }),
        });

        const result = await response.json();

        if (response.ok && result.success) {
          setSubmitted(true);
          reset();
          triggerConfetti();
          return;
        } else {
          throw new Error(result.message || "Gagal mengirim melalui server Web3Forms.");
        }
      } catch (err: any) {
        console.error("Web3Forms submission error:", err);
        setErrorMessage(
          err?.message ||
            (lang === "id"
              ? "Gagal mengirim pesan otomatis melalui gateway. Anda dapat menggunakan tombol Buka Draft di Email Client di bawah."
              : "Failed to send message via gateway. You can use the Open Draft in Email Client button below.")
        );
        return;
      } finally {
        setIsSubmitting(false);
      }
    }

    // Strategy 2: Internal Next.js API route (/api/contact) if running local Node server
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.status === 200) {
        const result = await response.json();
        if (result.success) {
          setSubmitted(true);
          reset();
          triggerConfetti();
          setIsSubmitting(false);
          return;
        }
      }
    } catch {
      // Endpoint 404 or network unreachable on static GitHub Pages
    }

    // Strategy 3: Zero-config fallback on static host (Opens pre-filled email client)
    // The message is not sent until the visitor sends the draft, so keep the form and say so.
    handleOpenMailtoDraft();
    setErrorMessage(t.contact.form.draftNotice);
    setIsSubmitting(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(t.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 bg-ink text-paper brutal-grid-dark border-b-4 border-ink overflow-hidden">
      <div className="w-full max-w-[1320px] mx-auto px-4 md:px-8">
        
        {/* Full Width Mega Heading */}
        <div className="mb-16">
          <h2 className="font-display font-extrabold uppercase text-clamp-h1 lg:text-mega leading-[0.9] tracking-tight">
            <span>{t.contact.headingPart1}</span>
            <span className="relative inline-block mx-1">
              <span className="absolute inset-0 bg-primary -rotate-2 border-3 border-paper translate-y-1 shadow-[4px_4px_0_#FFE14D]" />
              <span className="relative text-ink px-3 py-0.5">{t.contact.headingHighlight}</span>
            </span>
            <span>{t.contact.headingPart2}</span>
          </h2>
        </div>

        {/* 2 Columns Layout: Form (Cols 1-7) & Info (Cols 8-12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border-4 border-primary bg-primary text-ink p-8 shadow-[8px_8px_0_#FFFDF5]">
                <h3 className="font-display font-black text-2xl md:text-3xl uppercase mb-2">
                  {t.contact.form.successTitle}
                </h3>
                <p className="font-mono text-sm md:text-base font-bold mb-6">
                  {t.contact.form.successMessage}
                </p>
                <BrutalistButton
                  variant="dark"
                  size="sm"
                  onClick={() => setSubmitted(false)}
                >
                  {t.contact.form.resetButton}
                </BrutalistButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {errorMessage && (
                  <div className="border-3 border-accent-pink bg-accent-pink/15 text-paper p-5 font-mono text-xs md:text-sm font-bold flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <span className="text-accent-pink text-base shrink-0">⚠</span>
                      <div>
                        <p className="text-accent-pink uppercase tracking-wider mb-1">
                          {lang === "id" ? "KENDALA PENGIRIMAN" : "DELIVERY NOTICE"}
                        </p>
                        <p className="text-paper/90 font-medium leading-relaxed">{errorMessage}</p>
                      </div>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={handleOpenMailtoDraft}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-primary text-ink font-mono font-bold text-xs uppercase border-2 border-paper hover:bg-[#ffe666] transition-all cursor-pointer shadow-[3px_3px_0_#FFFDF5]"
                      >
                        <Mail className="w-3.5 h-3.5 stroke-[3]" />
                        <span>{t.contact.form.mailtoFallback}</span>
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-mono font-bold text-xs uppercase tracking-wider text-paper mb-2">
                    {t.contact.form.nameLabel}
                  </label>
                  <input
                    type="text"
                    {...register("nama", { required: t.contact.form.nameRequired })}
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full bg-ink text-paper font-mono text-sm p-4 border-4 border-paper focus:border-primary focus:shadow-[6px_6px_0_#FFE14D] outline-none transition-all placeholder:text-paper/40"
                  />
                  {errors.nama && (
                    <span className="font-mono text-xs text-accent-pink font-bold mt-1.5 inline-block">
                      {errors.nama.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block font-mono font-bold text-xs uppercase tracking-wider text-paper mb-2">
                    {t.contact.form.emailLabel}
                  </label>
                  <input
                    type="email"
                    {...register("email", {
                      required: t.contact.form.emailRequired,
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: t.contact.form.emailInvalid,
                      },
                    })}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full bg-ink text-paper font-mono text-sm p-4 border-4 border-paper focus:border-primary focus:shadow-[6px_6px_0_#FFE14D] outline-none transition-all placeholder:text-paper/40"
                  />
                  {errors.email && (
                    <span className="font-mono text-xs text-accent-pink font-bold mt-1.5 inline-block">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block font-mono font-bold text-xs uppercase tracking-wider text-paper mb-2">
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    rows={5}
                    {...register("pesan", {
                      required: t.contact.form.messageRequired,
                      minLength: { value: 10, message: t.contact.form.messageMin },
                    })}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="w-full bg-ink text-paper font-mono text-sm p-4 border-4 border-paper focus:border-primary focus:shadow-[6px_6px_0_#FFE14D] outline-none transition-all placeholder:text-paper/40 resize-y"
                  />
                  {errors.pesan && (
                    <span className="font-mono text-xs text-accent-pink font-bold mt-1.5 inline-block">
                      {errors.pesan.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <BrutalistButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                    icon={<Send className="w-5 h-5 stroke-[3]" />}
                  >
                    {isSubmitting ? t.contact.form.submittingButton : t.contact.form.submitButton}
                  </BrutalistButton>

                  <button
                    type="button"
                    onClick={handleOpenMailtoDraft}
                    title="Buka langsung pesan ini di aplikasi email Anda"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3.5 bg-paper/10 text-paper hover:bg-paper hover:text-ink font-mono font-bold text-xs uppercase border-3 border-paper/60 hover:border-paper transition-all cursor-pointer select-none"
                    data-cursor="link"
                  >
                    <Mail className="w-4 h-4 stroke-[2.5]" />
                    <span>{t.contact.form.mailtoFallback}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Info & Socials (Cols 8-12) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-primary mb-3">
                {t.contact.directLabel}
              </h3>
              
              {/* Copy Email Button Box */}
              <div className="border-4 border-paper p-5 bg-ink shadow-[6px_6px_0_#FFFDF5] mb-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-base md:text-lg text-primary break-all">
                    {t.contact.email}
                  </span>
                  <button
                    onClick={copyEmail}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-paper text-ink font-mono font-bold text-xs uppercase border-2 border-paper hover:bg-primary transition-colors shrink-0"
                    data-cursor="link"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-700 stroke-[3]" />
                        <span>{t.contact.copiedButton}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 stroke-[2.5]" />
                        <span>{t.contact.copyButton}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Media Links */}
              <div>
                <h3 className="font-mono font-bold text-xs uppercase tracking-wider text-primary mb-3">
                  {lang === "id" ? "TEMUKAN SAYA DI" : "FIND ME ON"}
                </h3>
                <div className="flex flex-col gap-3">
                  {t.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between px-5 py-3.5 border-3 border-paper font-mono font-bold text-sm uppercase text-paper hover:bg-primary hover:text-ink hover:border-primary transition-all duration-150 shadow-[4px_4px_0_#FFFDF5] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                      data-cursor="link"
                    >
                      <span>{social.label}</span>
                      <span className="text-primary group-hover:text-ink group-hover:translate-x-1 transition-transform">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="border-3 border-paper p-4 bg-paper/5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-paper">
                <span className="w-2.5 h-2.5 bg-primary rounded-full animate-pulse" />
                <span>
                  {lang === "id"
                    ? "STATUS: TERSEDIA UNTUK FREELANCE & FULLTIME"
                    : "STATUS: OPEN FOR FREELANCE & FULLTIME"}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
