"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";
import Badge from "@/components/ui/Badge";
import data from "@/data/content/contact.json";

type Field = { label: string; placeholder: string; required?: boolean };
type Status = "idle" | "sending" | "sent" | "error";

const labelCls =
  "mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";
const fieldCls =
  "w-full rounded-[10px] border border-line bg-white/[0.03] px-4 py-3.5 text-sm text-primary placeholder:text-faint outline-none transition-all duration-300 ease-out-expo hover:border-line-strong focus:border-primary/30 focus:bg-primary/[0.03]";

function Asterisk() {
  return <span className="ml-1 text-warn">*</span>;
}
function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const f = data.fields as Record<string, Field>;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");

    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      firstName: fd.get("firstName"),
      lastName: fd.get("lastName"),
      email: fd.get("email"),
      template: fd.get("template"),
      message: fd.get("message"),
      website: fd.get("website"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `Request failed (${res.status})`);
      }

      setStatus("sent");
      form.reset(); // Reset form setelah sukses
    } catch (err) {
      setStatus("error");
      setErrMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <Badge>{data.badge}</Badge>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-tighter md:text-6xl">
            <span className="block">{data.titleLines[0]}</span>
            <span className="block">{data.titleLines[1]}</span>
          </h2>
        </motion.div>

        <motion.form
          ref={formRef}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={1}
          onSubmit={onSubmit}
          className="mt-12 rounded-[24px] border border-line bg-transparent p-7 md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelCls}>
                {f.firstName.label}
                <Asterisk />
              </label>
              <input
                name="firstName"
                required
                type="text"
                placeholder={f.firstName.placeholder}
                className={fieldCls}
              />
            </div>
            <div>
              <label className={labelCls}>
                {f.lastName.label}
                <Asterisk />
              </label>
              <input
                name="lastName"
                required
                type="text"
                placeholder={f.lastName.placeholder}
                className={fieldCls}
              />
            </div>
            <div>
              <label className={labelCls}>
                {f.email.label}
                <Asterisk />
              </label>
              <input
                name="email"
                required
                type="email"
                placeholder={f.email.placeholder}
                className={fieldCls}
              />
            </div>
            <div>
              <label className={labelCls}>
                {f.template.label}
                <Asterisk />
              </label>
              <div className="relative">
                <select
                  name="template"
                  required
                  defaultValue=""
                  className={`${fieldCls} appearance-none pr-10`}
                >
                  <option value="" disabled>
                    {f.template.placeholder}
                  </option>
                  {data.templateOptions.map((o) => (
                    <option
                      key={o}
                      value={o}
                      className="bg-elevated text-primary"
                    >
                      {o}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint"
                  aria-hidden
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <label className={labelCls}>
              {f.message.label}
              <Asterisk />
            </label>
            <textarea
              name="message"
              required
              rows={5}
              placeholder={f.message.placeholder}
              className={`${fieldCls} resize-y leading-relaxed`}
            />
          </div>

          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
          />

          <button
            type="submit"
            disabled={status === "sending" || status === "sent"}
            className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-500 ease-out-expo ${
              status === "sent"
                ? "cursor-default border border-line-strong bg-transparent text-primary"
                : "bg-primary text-base hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)] disabled:opacity-60"
            }`}
          >
            {status === "sending" ? (
              "Sending…"
            ) : status === "sent" ? (
              <>
                <Check /> Message sent — we&apos;ll reply within 24h
              </>
            ) : (
              data.submit
            )}
          </button>

          {status === "error" && (
            <p className="mt-4 text-center text-sm text-danger">{errMsg}</p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
