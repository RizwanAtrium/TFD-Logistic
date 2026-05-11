"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cloneElement, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { TextHover } from "@/components/common/TextHover";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone"),
  email: z.string().email("Enter a valid email"),
});

type FormValues = z.infer<typeof schema>;

type ContactModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", email: "" },
  });

  const onSubmit = (values: FormValues) => {
    console.info("Frontend-ready lead payload", values);
    setSent(true);
    reset();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/55 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Contact request"
            className="relative w-full max-w-[620px] rounded-[8px] bg-cream p-5 text-navy shadow-2xl md:p-8"
            initial={{ y: 36, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 24, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              aria-label="Close modal"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-[4px] bg-white text-navy"
              onClick={() => {
                onOpenChange(false);
                setSent(false);
              }}
            >
              <X className="h-5 w-5" />
            </button>

            <p className="mb-10 text-[0.65rem] font-black uppercase text-muted">Feedback / Contact Us</p>
            <h2 className="max-w-[16rem] text-5xl font-black uppercase leading-[0.9] md:text-7xl">
              Leave a request
            </h2>
            <p className="mt-5 max-w-[25rem] text-sm font-semibold text-muted">
              Our specialist will offer the optimal logistics solution for your cargo.
            </p>

            {sent ? (
              <div className="mt-10 rounded-[6px] bg-navy p-6 text-white">
                <p className="text-2xl font-black uppercase">Request sent</p>
                <p className="mt-2 text-sm text-white/70">We will call you back soon.</p>
              </div>
            ) : (
              <form className="mt-10 space-y-4" onSubmit={handleSubmit(onSubmit)}>
                <Field label="Full name" error={errors.name?.message}>
                  <input {...register("name")} placeholder="Full name" />
                </Field>
                <Field label="Phone number" error={errors.phone?.message}>
                  <input {...register("phone")} placeholder="Phone number" />
                </Field>
                <Field label="E-mail" error={errors.email?.message}>
                  <input {...register("email")} placeholder="E-mail" />
                </Field>
                <button className="mvp-button mvp-button--accent group h-16 w-full rounded-[4px] text-xs font-black uppercase">
                  <TextHover>Send a request</TextHover>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>>;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <div className="rounded-[4px] bg-white px-4 py-2">
        {cloneElement(children, {
          className:
            "h-12 w-full border-0 bg-transparent text-sm font-bold text-navy outline-none placeholder:text-[0.72rem] placeholder:font-black placeholder:uppercase placeholder:text-navy/45",
        })}
      </div>
      {error ? <span className="mt-1 block text-xs font-semibold text-accent">{error}</span> : null}
    </label>
  );
}
