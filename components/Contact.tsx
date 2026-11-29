"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { HiMail, HiAcademicCap, HiCheckCircle } from "react-icons/hi";
import { profile } from "@/data/profile";
import { Section } from "./ui";

// EmailJS public identifiers (safe to expose; restrict allowed origins in the EmailJS dashboard).
const EMAILJS = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_vx9przg",
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_cxmab8a",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "yF_RyrMDGNH7KFZjW",
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"" | "sending" | "success" | "error">("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, form, EMAILJS.publicKey);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-lg border border-line bg-surface px-3 py-2 text-[14px] text-ink outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <Section id="contact" title="Contact" kicker="Let's collaborate" className="border-t border-line">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4 text-[15px] leading-7">
          <p>{profile.contactNote}</p>
          <p className="flex items-center gap-2">
            <HiMail className="h-5 w-5 text-accent" />
            <a className="link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          {profile.emailAcademic && (
            <p className="flex items-center gap-2">
              <HiAcademicCap className="h-5 w-5 text-accent" />
              <a className="link" href={`mailto:${profile.emailAcademic}`}>
                {profile.emailAcademic}
              </a>
            </p>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-[14px]">
            {profile.links.map((l) => (
              <a key={l.label} className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="card space-y-3 p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[12px] font-medium text-ink-3">Name</span>
              <input required name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-medium text-ink-3">Email</span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={field}
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-[12px] font-medium text-ink-3">Message</span>
            <textarea
              required
              rows={5}
              name="message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={field}
            />
          </label>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[13px] text-ink-3" aria-live="polite">
              {status === "success" && (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <HiCheckCircle className="h-4 w-4" /> Sent — thank you!
                </span>
              )}
              {status === "error" && <span className="text-red-600">Could not send. Please email me directly.</span>}
            </p>
            <button
              type="submit"
              disabled={status === "sending"}
              className="rounded-lg bg-accent px-4 py-2 text-[14px] font-semibold text-white hover:opacity-90 disabled:opacity-60 dark:text-slate-900"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}
